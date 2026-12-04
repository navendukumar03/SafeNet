/* ============================================================
   Digital Safety & AI Literacy Hub — App Shell JS
   ============================================================ */

(function () {
  'use strict';

const TUTOR_EXERCISE_EFFECTS_URL = new URL('../assets/tutor-exercise-effects.svg', document.currentScript.src).href;
const AI_TUTOR_MODEL = 'gemini-3.5-flash-lite';
const PROFILE_STORAGE_KEY = 'safenet-profile-v1';
const PROFILE_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

function getAITutorProxyUrl() {
  return window.location.pathname.includes('/pages/') ? '../proxy.php' : 'proxy.php';
}

async function requestAITutorResponse(messages, { temperature = 0.65, maxTokens = 700 } = {}) {
  let response;
  try {
    response = await fetch(getAITutorProxyUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: AI_TUTOR_MODEL,
        temperature,
        max_tokens: maxTokens,
        messages
      })
    });
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Cannot connect to the AI proxy. Start the site with PHP from the project folder (not by opening the HTML file directly), and confirm the server is running.');
    }
    throw error;
  }

  const responseText = await response.text();
  let data = {};
  if (responseText) {
    try {
      const parsedResponse = JSON.parse(responseText);
      if (parsedResponse && typeof parsedResponse === 'object') {
        data = parsedResponse;
      }
    } catch (error) {
      if (response.ok) {
        throw new Error('The AI proxy returned an invalid response. Confirm the site is running through PHP.');
      }
    }
  }

  if (!response.ok) {
    const apiError = typeof data.error === 'string'
      ? data.error
      : data.error?.message;
    const detail = typeof apiError === 'string' ? apiError.trim().slice(0, 300) : '';
    const responseBody = responseText.trim().replace(/\s+/g, ' ').slice(0, 300);
    if (response.status === 404 && !detail) {
      throw new Error('AI proxy not found. Run the site through PHP from the project folder so proxy.php is available.');
    }
    throw new Error(detail || (responseBody
      ? `AI service returned HTTP ${response.status}: ${responseBody}`
      : `AI service returned HTTP ${response.status}.`));
  }

  const content = data.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) {
    throw new Error('AI service returned an empty response.');
  }

  return content.trim();
}

function appendPromptTutorInline(parent, text) {
  const tokenPattern = /\*\*([^*]+)\*\*|\*([^*\n]+)\*|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|<br\s*\/?>/gi;
  let lastIndex = 0;
  let match;

  while ((match = tokenPattern.exec(text)) !== null) {
    parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));

    if (match[1]) {
      const strong = document.createElement('strong');
      strong.textContent = match[1];
      parent.appendChild(strong);
    } else if (match[2]) {
      const emphasis = document.createElement('em');
      emphasis.textContent = match[2];
      parent.appendChild(emphasis);
    } else if (match[3]) {
      const code = document.createElement('code');
      code.textContent = match[3];
      parent.appendChild(code);
    } else if (match[4]) {
      const link = document.createElement('a');
      link.href = match[5];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = match[4];
      parent.appendChild(link);
    } else {
      parent.appendChild(document.createElement('br'));
    }

    lastIndex = tokenPattern.lastIndex;
  }

  parent.appendChild(document.createTextNode(text.slice(lastIndex)));
}

function splitPromptTutorTableRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim());
}

function isPromptTutorTableDivider(line) {
  const cells = splitPromptTutorTableRow(line);
  return cells.length > 1 && cells.every(cell => /^:?-{3,}:?$/.test(cell));
}

function renderPromptTutorResponse(container, text) {
  const fragment = document.createDocumentFragment();
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  let index = 0;

  function isBlockStart(line, nextLine) {
    return /^(#{1,6})\s+/.test(line) ||
      /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line) ||
      /^\s*[-*+]\s+/.test(line) ||
      /^\s*\d+[.)]\s+/.test(line) ||
      /^```/.test(line) ||
      (line.includes('|') && nextLine && isPromptTutorTableDivider(nextLine));
  }

  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) {
      index++;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*$/);
    if (headingMatch) {
      const heading = document.createElement(`h${Math.min(headingMatch[1].length + 1, 4)}`);
      appendPromptTutorInline(heading, headingMatch[2]);
      fragment.appendChild(heading);
      index++;
      continue;
    }

    if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(line)) {
      fragment.appendChild(document.createElement('hr'));
      index++;
      continue;
    }

    if (/^```/.test(line)) {
      const codeLines = [];
      index++;
      while (index < lines.length && !/^```/.test(lines[index].trim())) {
        codeLines.push(lines[index]);
        index++;
      }
      if (index < lines.length) index++;
      const pre = document.createElement('pre');
      const code = document.createElement('code');
      code.textContent = codeLines.join('\n');
      pre.appendChild(code);
      fragment.appendChild(pre);
      continue;
    }

    if (line.includes('|') && lines[index + 1] && isPromptTutorTableDivider(lines[index + 1])) {
      const headers = splitPromptTutorTableRow(line);
      const tableWrap = document.createElement('div');
      tableWrap.className = 'prompt-studio__table-wrap';
      const table = document.createElement('table');
      table.className = 'prompt-studio__table';
      const thead = document.createElement('thead');
      const headerRow = document.createElement('tr');

      headers.forEach(headerText => {
        const cell = document.createElement('th');
        appendPromptTutorInline(cell, headerText);
        headerRow.appendChild(cell);
      });
      thead.appendChild(headerRow);
      table.appendChild(thead);

      const tbody = document.createElement('tbody');
      index += 2;
      while (index < lines.length && lines[index].includes('|') && lines[index].trim()) {
        const cells = splitPromptTutorTableRow(lines[index]);
        const row = document.createElement('tr');
        headers.forEach((_, cellIndex) => {
          const cell = document.createElement('td');
          appendPromptTutorInline(cell, cells[cellIndex] || '');
          row.appendChild(cell);
        });
        tbody.appendChild(row);
        index++;
      }

      table.appendChild(tbody);
      tableWrap.appendChild(table);
      fragment.appendChild(tableWrap);
      continue;
    }

    const unorderedItem = line.match(/^\s*[-*+]\s+(.+)$/);
    const orderedItem = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (unorderedItem || orderedItem) {
      const list = document.createElement(unorderedItem ? 'ul' : 'ol');
      const itemPattern = unorderedItem ? /^\s*[-*+]\s+(.+)$/ : /^\s*\d+[.)]\s+(.+)$/;
      while (index < lines.length) {
        const item = lines[index].trim().match(itemPattern);
        if (!item) break;
        const listItem = document.createElement('li');
        appendPromptTutorInline(listItem, item[1]);
        list.appendChild(listItem);
        index++;
      }
      fragment.appendChild(list);
      continue;
    }

    const paragraph = document.createElement('p');
    appendPromptTutorInline(paragraph, line);
    index++;
    while (index < lines.length && lines[index].trim() && !isBlockStart(lines[index].trim(), lines[index + 1])) {
      paragraph.appendChild(document.createTextNode(' '));
      appendPromptTutorInline(paragraph, lines[index].trim());
      index++;
    }
    fragment.appendChild(paragraph);
  }

  container.replaceChildren(fragment);
}

/* ---------- Color Theme Toggle ---------- */
function initThemeToggle() {
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'icon-btn theme-toggle';
  let transitionTimeout;

  function updateToggle(theme) {
    const isDark = theme === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    const label = `Switch to ${nextTheme} mode`;

    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.title = label;
    toggle.innerHTML = `<i data-lucide="${isDark ? 'sun' : 'moon'}" aria-hidden="true"></i>`;
    if (window.lucide) lucide.createIcons();
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion) {
      root.classList.add('theme-transitioning');
      window.clearTimeout(transitionTimeout);
      transitionTimeout = window.setTimeout(() => {
        root.classList.remove('theme-transitioning');
      }, 350);
    }

    root.dataset.theme = theme;
    updateToggle(theme);

    try {
      localStorage.setItem('safenet-theme', theme);
    } catch (error) {
      console.warn('SafeNet could not save the color theme preference.', error);
    }
  }

  const currentTheme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  const avatar = topbar.querySelector('.avatar');
  if (avatar) topbar.insertBefore(toggle, avatar);
  else topbar.appendChild(toggle);
  updateToggle(currentTheme);

  toggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

/* ---------- Local Profile ---------- */
function initProfile() {
  const topbar = document.querySelector('.topbar');
  const staticAvatar = topbar?.querySelector('.avatar');
  if (!topbar || !staticAvatar) return;

  const avatar = document.createElement('button');
  avatar.type = 'button';
  avatar.className = `${staticAvatar.className} profile-avatar`;
  avatar.textContent = staticAvatar.textContent.trim() || 'DS';
  avatar.setAttribute('aria-label', 'Open your profile');
  avatar.setAttribute('aria-haspopup', 'dialog');
  avatar.setAttribute('aria-controls', 'profileDialog');
  staticAvatar.replaceWith(avatar);

  const dialog = document.createElement('dialog');
  dialog.className = 'profile-dialog';
  dialog.id = 'profileDialog';
  dialog.setAttribute('aria-labelledby', 'profileDialogTitle');
  dialog.innerHTML = `
    <form class="profile-dialog__form">
      <div class="profile-dialog__header">
        <div>
          <p class="profile-dialog__eyebrow">YOUR ACCOUNT</p>
          <h2 id="profileDialogTitle">Your profile</h2>
        </div>
        <button class="profile-dialog__close" type="button" data-profile-close aria-label="Close profile">
          <i data-lucide="x" aria-hidden="true"></i>
        </button>
      </div>
      <div class="profile-dialog__photo-row">
        <div class="profile-dialog__preview" data-profile-preview role="img" aria-label="Profile initials"></div>
        <div class="profile-dialog__photo-content">
          <strong>Profile photo</strong>
          <div class="profile-dialog__photo-actions">
            <button class="btn btn--secondary" type="button" data-profile-choose>Choose photo</button>
            <button class="profile-dialog__remove" type="button" data-profile-remove>Remove</button>
            <input data-profile-file type="file" accept="image/jpeg,image/png,image/webp" hidden>
          </div>
        </div>
      </div>
      <label class="profile-dialog__label" for="profileDisplayName">Name</label>
      <input class="profile-dialog__input" id="profileDisplayName" name="displayName" type="text"
        maxlength="60" autocomplete="name" placeholder="Add your name">
      <p class="profile-dialog__status" data-profile-status role="status" aria-live="polite"></p>
      <div class="profile-dialog__actions">
        <button class="btn btn--secondary" type="button" data-profile-close>Cancel</button>
        <button class="btn btn--primary" type="submit">Save profile</button>
      </div>
    </form>
  `;
  document.body.appendChild(dialog);
  if (window.lucide) lucide.createIcons();

  const preview = dialog.querySelector('[data-profile-preview]');
  const nameInput = dialog.querySelector('#profileDisplayName');
  const fileInput = dialog.querySelector('[data-profile-file]');
  const status = dialog.querySelector('[data-profile-status]');
  let profile = { name: '', photo: '' };
  let pendingPhoto = '';
  let loadError = '';

  function getInitials(name) {
    const words = name.trim().split(/\s+/).filter(Boolean);
    return words.slice(0, 2).map(word => Array.from(word)[0].toLocaleUpperCase()).join('') || 'DS';
  }

  function renderAvatar() {
    avatar.replaceChildren();
    avatar.classList.toggle('has-photo', Boolean(profile.photo));

    if (profile.photo) {
      const image = document.createElement('img');
      image.src = profile.photo;
      image.alt = '';
      avatar.appendChild(image);
    } else {
      avatar.textContent = getInitials(profile.name);
    }
  }

  function renderPreview() {
    preview.replaceChildren();

    if (pendingPhoto) {
      const image = document.createElement('img');
      image.src = pendingPhoto;
      image.alt = '';
      preview.appendChild(image);
      preview.setAttribute('aria-label', 'Selected profile photo');
    } else {
      const initials = document.createElement('span');
      initials.textContent = getInitials(nameInput.value);
      preview.appendChild(initials);
      preview.setAttribute('aria-label', `Profile initials ${initials.textContent}`);
    }
  }

  function setStatus(message, isError) {
    status.textContent = message;
    status.dataset.state = isError ? 'error' : 'info';
  }

  try {
    const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (savedProfile) {
      const parsed = JSON.parse(savedProfile);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Saved profile data has an unexpected format.');
      }

      profile.name = typeof parsed.name === 'string' ? parsed.name.trim().slice(0, 60) : '';
      if (typeof parsed.photo === 'string' && parsed.photo) {
        if (/^data:image\/(?:jpeg|png|webp);base64,/i.test(parsed.photo)) {
          profile.photo = parsed.photo;
        } else {
          loadError = 'The saved profile photo is invalid. Choose a new photo to replace it.';
        }
      }
    }
  } catch (error) {
    console.error('SafeNet could not load the saved profile.', error);
    loadError = 'The saved profile could not be loaded. Save a new profile to replace it.';
  }

  renderAvatar();

  avatar.addEventListener('click', () => {
    if (dialog.open) return;
    nameInput.value = profile.name;
    pendingPhoto = profile.photo;
    renderPreview();
    setStatus(loadError, Boolean(loadError));
    dialog.showModal();
  });

  dialog.querySelectorAll('[data-profile-close]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dialog.close();
  });

  nameInput.addEventListener('input', renderPreview);

  dialog.querySelector('[data-profile-choose]').addEventListener('click', () => fileInput.click());
  dialog.querySelector('[data-profile-remove]').addEventListener('click', () => {
    pendingPhoto = '';
    renderPreview();
    setStatus('Photo removed. Save your profile to apply the change.', false);
  });

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;

    try {
      const supportedTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (!supportedTypes.includes(file.type.toLowerCase())) {
        throw new Error('Choose a JPG, PNG, or WebP image.');
      }
      if (file.size > PROFILE_IMAGE_MAX_BYTES) {
        throw new Error('Choose an image smaller than 5 MB.');
      }

      const imageUrl = URL.createObjectURL(file);
      try {
        const image = new Image();
        image.src = imageUrl;
        try {
          await image.decode();
        } catch {
          throw new Error('The selected image could not be opened. Try another image.');
        }

        if (!image.naturalWidth || !image.naturalHeight ||
            image.naturalWidth * image.naturalHeight > 40000000) {
          throw new Error('Choose an image with smaller dimensions.');
        }

        const maxDimension = 512;
        const scale = Math.min(1, maxDimension / image.naturalWidth, maxDimension / image.naturalHeight);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext('2d');
        if (!context) throw new Error('Your browser could not process this image.');
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        const photo = canvas.toDataURL('image/webp', 0.84);
        if (!/^data:image\/(?:webp|png|jpeg);base64,/i.test(photo)) {
          throw new Error('Your browser could not save this image format.');
        }
        pendingPhoto = photo;
      } finally {
        URL.revokeObjectURL(imageUrl);
      }

      renderPreview();
      setStatus('Photo ready. Save your profile to apply it.', false);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'The selected photo could not be processed.', true);
    } finally {
      fileInput.value = '';
    }
  });

  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    const nextProfile = {
      name: nameInput.value.trim().slice(0, 60),
      photo: pendingPhoto
    };

    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    } catch (error) {
      console.error('SafeNet could not save the profile.', error);
      setStatus('Profile could not be saved. Check your browser storage and try again.', true);
      return;
    }

    profile = nextProfile;
    loadError = '';
    renderAvatar();
    renderPreview();
    setStatus('Profile saved on this browser.', false);
    dialog.close();
  });
}

/* ---------- Responsive Sidebar Toggle ---------- */
function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.topbar__mobile-toggle');

  if (!sidebar || !toggle) return;

  let backdrop = document.querySelector('.sidebar-backdrop');

  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'sidebar-backdrop';
    document.body.appendChild(backdrop);
  }

  function setToggleState(expanded, label) {
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.setAttribute('aria-label', label);
  }

  function open() {
    sidebar.classList.add('open');
    backdrop.classList.add('show');
    toggle.classList.add('active');
    setToggleState(true, 'Close menu');

    if (window.innerWidth <= 768) {
      document.body.style.overflow = 'hidden';
    }
  }

  function close() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
    toggle.classList.remove('active');
    setToggleState(false, 'Open menu');
    document.body.style.overflow = '';
  }

  function toggleSidebar() {
    if (window.innerWidth <= 768) {
      sidebar.classList.contains('open') ? close() : open();
    } else {
      const collapsed = document.documentElement.classList.toggle('sidebar-collapsed');
      if (!collapsed) sidebar.classList.remove('sidebar-peek');
      toggle.classList.toggle('active', collapsed);
      setToggleState(!collapsed, collapsed ? 'Expand navigation' : 'Collapse navigation');
      try {
        localStorage.setItem('safenet-sidebar-collapsed', String(collapsed));
      } catch (error) {
        console.warn('SafeNet could not save the sidebar preference.', error);
      }
    }
  }

  function updateCollapsedSidebarPeek(event) {
    if (event.pointerType !== 'mouse') return;

    if (window.innerWidth <= 768 || !document.documentElement.classList.contains('sidebar-collapsed')) {
      sidebar.classList.remove('sidebar-peek');
      return;
    }

    const isPeeking = sidebar.classList.contains('sidebar-peek');
    const pointerOverToggle = (() => {
      const bounds = toggle.getBoundingClientRect();
      return event.clientX >= bounds.left && event.clientX <= bounds.right
        && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
    })();

    if (pointerOverToggle && !isPeeking) return;

    if (event.clientX <= 8 || (isPeeking && event.clientX < sidebar.offsetWidth)) {
      sidebar.classList.add('sidebar-peek');
    } else {
      sidebar.classList.remove('sidebar-peek');
    }
  }

  function hideCollapsedSidebarPeek() {
    sidebar.classList.remove('sidebar-peek');
  }

  const isMobile = window.innerWidth <= 768;
  const isCollapsed = document.documentElement.classList.contains('sidebar-collapsed');
  setToggleState(
    isMobile ? sidebar.classList.contains('open') : !isCollapsed,
    isMobile ? (sidebar.classList.contains('open') ? 'Close menu' : 'Open menu')
      : (isCollapsed ? 'Expand navigation' : 'Collapse navigation')
  );

  toggle.addEventListener('click', toggleSidebar);
  backdrop.addEventListener('click', close);
  document.addEventListener('pointermove', updateCollapsedSidebarPeek, { passive: true });
  document.addEventListener('pointerout', (event) => {
    if (event.relatedTarget === null) hideCollapsedSidebarPeek();
  });
  window.addEventListener('blur', hideCollapsedSidebarPeek);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  sidebar.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('.nav-item') && window.innerWidth <= 768) {
      close();
    }
  });
}

  /* ---------- Active nav highlight ---------- */
  function initActiveNav() {
    const current = document.body.dataset.page;
    if (!current) return;
    document.querySelectorAll('.nav-item[data-page]').forEach((item) => {
      item.classList.toggle('active', item.dataset.page === current);
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach((group) => {
      const tabs = group.querySelectorAll('.tab, .prompt-tab');
      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          tabs.forEach((t) => t.classList.remove('tab--active', 'prompt-tab--active'));
          if (tab.classList.contains('prompt-tab')) tab.classList.add('prompt-tab--active');
          else tab.classList.add('tab--active');
        });
      });
    });
  }

/* ============================================================
     CONTENT & DASHBOARD ENGINE (Step-by-Step System)
     ============================================================ */
  
  let currentModuleLessons = [];
  let currentLessonIndex = 0;

  function renderLearningModule() {
    const pageId = document.body.dataset.page;
    const moduleData = LearningData[pageId];
    const container = document.getElementById('lessonContainer');
    if (!moduleData || !container) return;

    // Flatten all lessons into one array
    currentModuleLessons = [];
    moduleData.chapters.forEach(chapter => {
      chapter.lessons.forEach(lesson => {
        currentModuleLessons.push({ ...lesson, chapterTitle: chapter.chapterTitle });
      });
    });

    // Find the first uncompleted lesson to start from
    currentLessonIndex = 0;
    for (let i = 0; i < currentModuleLessons.length; i++) {
      if (!StorageEngine.isLessonComplete(currentModuleLessons[i].id)) {
        currentLessonIndex = i;
        break;
      }
    }

    // Render the current lesson
    renderSingleLesson(container);
  }

  function renderSingleLesson(container) {
    const lesson = currentModuleLessons[currentLessonIndex];
    const isComplete = StorageEngine.isLessonComplete(lesson.id);
    const totalLessons = currentModuleLessons.length;
    const progressPercent = Math.round((currentLessonIndex / totalLessons) * 100);

    // Videos HTML
    let videosHtml = '';
    if (lesson.videos && lesson.videos.length > 0) {
      videosHtml = `
        <div class="mt-5" style="border-top: 1px solid var(--border); padding-top: var(--s5);">
          <h4 class="mb-4" style="font-size: 14px; font-weight: 600; display: flex; align-items: center; gap: 6px;">
            <i data-lucide="youtube" style="color: #FF0000;"></i> Recommended Videos
          </h4>
          <div class="grid grid-2" style="gap: var(--s4);">
            ${lesson.videos.map(vid => `
              <div class="card" style="padding: var(--s3); border-radius: var(--radius-sm);">
                <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 8px; margin-bottom: var(--s3);">
                  <iframe src="${vid.url}?rel=0" referrerpolicy="strict-origin-when-cross-origin" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allowfullscreen></iframe>
                </div>
                <div class="text-sm font-600" style="line-height: 1.4;">${vid.title}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Knowledge Check HTML
    let knowledgeHtml = '';
    if (lesson.knowledgeCheck && lesson.knowledgeCheck.length > 0) {
      knowledgeHtml = `
        <div class="knowledge-check mt-5">
          <h4><i data-lucide="check-circle"></i> Knowledge Check</h4>
          <ol>${lesson.knowledgeCheck.map(q => `<li>${q.question}</li>`).join('')}</ol>
          <details>
            <summary>Reveal Answers</summary>
            <div style="margin-top: 10px;">
              ${lesson.knowledgeCheck.map((q, i) => `<p><strong>Q${i+1}:</strong> ${q.answer}</p>`).join('')}
            </div>
          </details>
        </div>
      `;
    }

    // Build the lesson HTML
    container.innerHTML = `
      <div class="flex flex-between flex-center mb-4" style="flex-wrap: wrap; gap: 10px; align-items: flex-start;">
        <div>
          <span class="badge badge--neutral" style="margin-bottom: 8px;">${lesson.chapterTitle}</span>
          <h2 style="font-size: 24px; font-weight: 700; margin: 0;">${lesson.title}</h2>
        </div>
        
        <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 12px;">
          
          <!-- PREMIUM CUSTOM DROPDOWN -->
          <div style="position: relative; display: inline-block;">
            <button id="customDropBtn" class="btn btn--secondary" style="padding: 8px 12px; font-size: 12px; gap: 8px; border-color: var(--border); background: var(--bg-surface);">
              <i data-lucide="list" style="width: 14px; height: 14px;"></i>
              Jump to Lesson
              <i data-lucide="chevron-down" style="width: 14px; height: 14px; opacity: 0.5;"></i>
            </button>
            <div id="customDropMenu" style="display: none; position: absolute; right: 0; top: 110%; background: var(--bg-surface); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-lift); z-index: 100; width: max-content; max-width: 300px; max-height: 250px; overflow-y: auto; padding: 6px;">
              <div style="font-size: 10px; font-weight: 700; color: var(--text-secondary); padding: 6px 10px; text-transform: uppercase; letter-spacing: 0.5px;">Select a Lesson</div>
              ${currentModuleLessons.map((l, idx) => `
                <button class="jump-item-btn" data-index="${idx}" style="display: block; width: 100%; text-align: left; padding: 8px 10px; font-size: 12px; border-radius: 6px; border: none; background: ${idx === currentLessonIndex ? 'var(--accent-soft)' : 'transparent'}; color: ${idx === currentLessonIndex ? 'var(--accent-hover)' : 'var(--text-primary)'}; cursor: pointer; transition: background 0.15s; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-family: inherit; ${idx === currentLessonIndex ? 'font-weight: 600;' : ''}">
                  ${idx + 1}. ${l.title}
                </button>
              `).join('')}
            </div>
          </div>

          <div style="text-align: right;">
            <div class="text-xs text-muted mb-1">Lesson ${currentLessonIndex + 1} of ${totalLessons}</div>
            <div class="progress" style="width: 150px;"><div class="progress__fill" style="width: ${progressPercent}%"></div></div>
          </div>
        </div>
      </div>

      <div class="card" style="border-left: 4px solid var(--accent); padding: var(--s6);">
        <div class="flex flex-between flex-center mb-4">
          <p style="font-size: 14px; color: var(--text-secondary); margin: 0;">
            <strong>Objective:</strong> ${lesson.objective}
          </p>
          <span class="badge badge--sage"><i data-lucide="clock" style="width:12px;height:12px;margin-right:4px;"></i> ${lesson.readingTime}</span>
        </div>
        
        <div class="lesson-text mt-4">${lesson.content}</div>
        
        <div class="mt-4 flex gap-2" style="flex-wrap: wrap;">
          ${lesson.keyTerms.map(term => `<span class="badge badge--neutral">${term}</span>`).join('')}
        </div>

        ${videosHtml}
        ${knowledgeHtml}

        <div class="flex flex-between flex-center mt-6 pt-5" style="border-top: 1px solid var(--border); flex-wrap: wrap; gap: 10px;">
          <div class="text-sm text-muted"><strong>Summary:</strong> ${lesson.summary}</div>
          
          <div class="flex gap-3 lesson-navigation__actions">
            <button class="btn btn--secondary" id="prevLessonBtn" ${currentLessonIndex === 0 ? 'disabled style="opacity:0.5;"' : ''}>
              <i data-lucide="arrow-left"></i> Previous
            </button>
            
            <button class="btn btn--primary complete-btn" data-lesson-id="${lesson.id}" ${isComplete ? 'disabled style="opacity:0.6;background:var(--text-secondary);"' : ''}>
              ${isComplete ? '<i data-lucide="check"></i> Completed' : 'Mark as Complete'}
            </button>

            <button class="btn btn--primary" id="nextLessonBtn" ${!isComplete || currentLessonIndex === totalLessons - 1 ? 'disabled style="opacity:0.5;"' : ''}>
              Next <i data-lucide="arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    `;

    if (window.lucide) lucide.createIcons();

    // --- Event Listeners ---

    // 1. Mark as Complete
    const completeBtn = container.querySelector('.complete-btn');
    completeBtn.addEventListener('click', function() {
      const lessonId = this.getAttribute('data-lesson-id');
      StorageEngine.markLessonComplete(lessonId);
      evaluateLearningAchievements();
      
      // Update sidebar checkmark
      const sidebarLink = document.querySelector(`.lesson-nav-link[data-index="${currentLessonIndex}"]`);
      if (sidebarLink) {
        sidebarLink.innerHTML = `<i data-lucide="check-circle" style="color:var(--accent); width:14px; height:14px;"></i> ${lesson.title}`;
        if (window.lucide) lucide.createIcons();
      }

      renderSingleLesson(container);
    });

    // 2. Next Button
    const nextBtn = container.querySelector('#nextLessonBtn');
    nextBtn.addEventListener('click', () => {
      if (currentLessonIndex < totalLessons - 1) {
        currentLessonIndex++;
        renderSingleLesson(container);
        updateSidebarActiveState(); // Call new function
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // 3. Previous Button
    const prevBtn = container.querySelector('#prevLessonBtn');
    prevBtn.addEventListener('click', () => {
      if (currentLessonIndex > 0) {
        currentLessonIndex--;
        renderSingleLesson(container);
        updateSidebarActiveState(); // Call new function
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // 4. PREMIUM CUSTOM DROPDOWN LOGIC
    const dropBtn = container.querySelector('#customDropBtn');
    const dropMenu = container.querySelector('#customDropMenu');
    const jumpItems = container.querySelectorAll('.jump-item-btn');

    if (dropBtn && dropMenu) {
      dropBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropMenu.style.display = dropMenu.style.display === 'none' ? 'block' : 'none';
      });

      document.addEventListener('click', (e) => {
        if (dropMenu.style.display === 'block' && !dropBtn.contains(e.target) && !dropMenu.contains(e.target)) {
          dropMenu.style.display = 'none';
        }
      });

      jumpItems.forEach(item => {
        item.addEventListener('click', (e) => {
          currentLessonIndex = parseInt(e.target.getAttribute('data-index'));
          renderSingleLesson(container);
          updateSidebarActiveState(); // Call new function
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }
    
    // Initial update on load
    updateSidebarActiveState();
  }

  // Function to highlight the active lesson in the sidebar
  function updateSidebarActiveState() {
    // Remove active class from all sidebar links
    document.querySelectorAll('.lesson-nav-link').forEach(link => {
      link.classList.remove('active');
    });
    
    // Add active class to current lesson
    const currentLink = document.querySelector(`.lesson-nav-link[data-index="${currentLessonIndex}"]`);
    if (currentLink) {
      currentLink.classList.add('active');
      // Scroll into view (sidebar)
      currentLink.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function initDashboardStats() {
    const progressVal = document.getElementById('dash-progress-val');
    if (!progressVal) return; 

    const completedCount = StorageEngine.getCompletedCount();
    let totalLessons = 0;
    Object.keys(LearningData).forEach(moduleKey => {
      LearningData[moduleKey].chapters.forEach(ch => { totalLessons += ch.lessons.length; });
    });

    const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

    document.getElementById('dash-progress-val').textContent = percent + '%';
    document.getElementById('dash-lessons-val').textContent = completedCount;
    document.getElementById('dash-total-val').textContent = totalLessons;

    const deltaMsg = document.getElementById('dash-progress-delta');
    if (completedCount > 0) {
      deltaMsg.textContent = `You've completed ${completedCount} lesson(s)`;
      deltaMsg.style.color = 'var(--accent)';
    }
  }

  function initContinueLearning() {
    const container = document.getElementById('continueLearningCard');
    if (!container) return;

    let nextLesson = null, nextModuleTitle = "", nextModuleLink = "", totalInModule = 0, completedInModule = 0;

    for (const [moduleKey, moduleData] of Object.entries(LearningData)) {
      let mTotal = 0, mCompleted = 0, found = false;
      moduleData.chapters.forEach(ch => {
        ch.lessons.forEach(l => {
          mTotal++;
          if (StorageEngine.isLessonComplete(l.id)) mCompleted++;
          else if (!found && !nextLesson) {
            nextLesson = l; nextModuleTitle = moduleData.title; nextModuleLink = `pages/${moduleKey}.html`; found = true;
          }
        });
      });
      if (found) { totalInModule = mTotal; completedInModule = mCompleted; }
    }

    if (nextLesson) {
      const percent = Math.round((completedInModule / totalInModule) * 100);
      container.innerHTML = `
        <div class="continue-card">
          <div class="continue-card__art" aria-hidden="true"><i data-lucide="play-circle" style="width:44px;height:44px;"></i></div>
          <div class="continue-card__body">
            <div class="continue-card__eyebrow">Up next</div>
            <h3 class="continue-card__title">${nextModuleTitle} · ${nextLesson.title}</h3>
            <p class="continue-card__meta">${nextLesson.objective} · ~${nextLesson.readingTime}</p>
            <div class="progress"><div class="progress__fill" style="width:${percent}%"></div></div>
            <div class="continue-card__pct"><span>${completedInModule} of ${totalInModule} lessons</span><span>${percent}% complete</span></div>
          </div>
          <a href="${nextModuleLink}" class="btn btn--primary" style="align-self:center;">Continue <i data-lucide="arrow-right"></i></a>
        </div>
      `;
      if (window.lucide) lucide.createIcons();
    } else {
      container.innerHTML = `<div class="card text-center p-5"><h3>You're all caught up!</h3></div>`;
    }
  }

  /* ============================================================
     QUIZ ENGINE
     ============================================================ */
  const quizData = typeof QuizData !== 'undefined' ? QuizData : {};
  let currentQuiz = null, currentQuestionIndex = 0, currentScore = 0;

  function initAssessmentCenter() {
    const quizGrid = document.getElementById('quizGrid');
    if (!quizGrid) return;

    let gridHtml = '';
    Object.keys(quizData).forEach(quizId => {
      const quiz = quizData[quizId];
      gridHtml += `
        <article class="quiz-card">
          <div class="quiz-card__head"><div class="module__icon" style="margin:0;"><i data-lucide="brain"></i></div><span class="badge badge--beginner">${quiz.badge}</span></div>
          <h3 class="quiz-card__title">${quiz.title}</h3>
          <p class="quiz-card__desc">${quiz.description}</p>
          <div class="quiz-card__stats"><span><i data-lucide="list-checks"></i> ${quiz.questions.length} questions</span></div>
          <button class="btn btn--primary btn--block start-quiz-btn" data-quiz-id="${quizId}">Start quiz</button>
        </article>
      `;
    });
    quizGrid.innerHTML = gridHtml;
    if (window.lucide) lucide.createIcons();

    document.querySelectorAll('.start-quiz-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        startQuiz(this.getAttribute('data-quiz-id'));
      });
    });
  }

  function startQuiz(quizId) {
    currentQuiz = quizData[quizId]; currentQuestionIndex = 0; currentScore = 0;
    document.getElementById('quizStartScreen').style.display = 'none';
    document.getElementById('activeQuizScreen').style.display = 'block';
    document.getElementById('quizResultsScreen').style.display = 'none';
    document.getElementById('activeQuizTitle').textContent = currentQuiz.title;
    loadQuestion();
  }

  function loadQuestion() {
    const questionData = currentQuiz.questions[currentQuestionIndex];
    document.getElementById('quizProgressText').textContent = `Question ${currentQuestionIndex + 1} of ${currentQuiz.questions.length}`;
    document.getElementById('quizProgressBar').style.width = `${((currentQuestionIndex) / currentQuiz.questions.length) * 100}%`;
    document.getElementById('questionText').textContent = questionData.q;
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    questionData.options.forEach((opt, index) => {
      const btn = document.createElement('button');
      btn.className = 'btn btn--secondary';
      btn.style.cssText = 'text-align: left; padding: var(--s4); height: auto;';
      btn.innerHTML = `<strong>${String.fromCharCode(65 + index)}.</strong> ${opt}`;
      btn.onclick = () => handleAnswer(index, btn);
      optionsContainer.appendChild(btn);
    });
    const feedbackDiv = document.getElementById('quizFeedback');
    feedbackDiv.classList.remove('quiz-feedback--correct', 'quiz-feedback--incorrect');
    feedbackDiv.style.display = 'none';
    document.getElementById('nextQuestionBtn').disabled = true;
  }


  function handleAnswer(selectedIndex, clickedBtn) {
    const questionData = currentQuiz.questions[currentQuestionIndex];
    const isCorrect = selectedIndex === questionData.correct;
    const allBtns = document.querySelectorAll('#optionsContainer .btn');
    
    // Disable all buttons
    allBtns.forEach(b => { b.disabled = true; b.style.opacity = '0.6'; });
    clickedBtn.style.opacity = '1';
    
    if (isCorrect) {
      // If correct, highlight the clicked button in blue
      clickedBtn.classList.add('quiz-option--correct');
      currentScore++;
    } else {
      // If wrong, highlight the clicked button in red
      clickedBtn.classList.add('quiz-option--incorrect');
      
      // AND highlight the correct answer in blue
      allBtns[questionData.correct].classList.add('quiz-option--correct');
    }

    const feedbackDiv = document.getElementById('quizFeedback');
    const feedbackTitle = document.getElementById('feedbackTitle');
    feedbackDiv.style.display = 'block';
    
    if (isCorrect) {
      feedbackTitle.innerHTML = '<i data-lucide="check-circle"></i> Correct!';
      feedbackDiv.classList.add('quiz-feedback--correct');
    } else {
      feedbackTitle.innerHTML = '<i data-lucide="x-circle"></i> Incorrect';
      feedbackDiv.classList.add('quiz-feedback--incorrect');
    }
    
    document.getElementById('feedbackText').textContent = questionData.explanation;
    if (window.lucide) lucide.createIcons();
    document.getElementById('nextQuestionBtn').disabled = false;
  }


  const nextBtn = document.getElementById('nextQuestionBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentQuestionIndex++;
      if (currentQuestionIndex < currentQuiz.questions.length) loadQuestion();
      else showResults();
    });
  }

  function showResults() {
    document.getElementById('activeQuizScreen').style.display = 'none';
    document.getElementById('quizResultsScreen').style.display = 'block';
    const percentage = Math.round((currentScore / currentQuiz.questions.length) * 100);
    document.getElementById('finalScoreText').textContent = percentage + '%';
    document.getElementById('finalScoreDetail').textContent = `You got ${currentScore} out of ${currentQuiz.questions.length} questions correct.`;
    StorageEngine.saveQuizScore(currentQuiz.title, percentage);
    evaluateLearningAchievements();
  }

  /* ============================================================
     INTERACTIVE LAB (Smart Prompt Generator)
     ============================================================ */
  function initPromptBuilder() {
    const copyBtn = document.getElementById('copyPromptBtn');
    const testBtn = document.getElementById('testPromptBtn');
    const resultBox = document.getElementById('aiSimulatorResult');
    const resultText = document.getElementById('aiSimulatorText');
    const originalPromptText = document.getElementById('originalPromptText');
    const outputBadge = document.getElementById('promptOutputBadge');
    const roughInput = document.getElementById('pb-rough-input');
    const usePromptBtn = document.getElementById('usePromptBtn');
    const builderStatus = document.getElementById('promptBuilderStatus');
    const actionStatus = document.getElementById('promptActionStatus');
    const aiResponsePanel = document.getElementById('promptAIResponse');
    const aiResponseStatus = document.getElementById('promptAIResponseStatus');
    const aiResponseText = document.getElementById('promptAIResponseText');

    if (!copyBtn || !testBtn || !resultBox || !resultText || !originalPromptText || !outputBadge || !roughInput ||
        !usePromptBtn || !builderStatus || !actionStatus || !aiResponsePanel || !aiResponseStatus || !aiResponseText) return;

    copyBtn.addEventListener('click', async () => {
      const prompt = resultText.value.trim();
      if (!prompt) {
        actionStatus.textContent = 'Generate or enter a prompt before copying it.';
        return;
      }

      try {
        await navigator.clipboard.writeText(prompt);
        actionStatus.textContent = 'Prompt copied. You can paste it into any AI tool.';
      } catch (error) {
        console.error('Prompt copy failed:', error);
        actionStatus.textContent = 'Could not access the clipboard. Select the prompt text and copy it manually.';
      }
    });

    resultText.addEventListener('input', () => {
      if (!aiResponsePanel.hidden) {
        aiResponsePanel.hidden = true;
        aiResponseText.textContent = '';
        aiResponseStatus.textContent = '';
        actionStatus.textContent = 'Prompt changed. Use it with AI Tutor again to get an answer for this version.';
      }
    });

    testBtn.addEventListener('click', async () => {
      const rawText = roughInput.value.trim();
      if (!rawText) {
        builderStatus.textContent = 'Add an idea first, then improve it.';
        roughInput.focus();
        return;
      }

      resultBox.hidden = false;
      resultBox.setAttribute('aria-busy', 'true');
      originalPromptText.textContent = rawText;
      resultText.value = '';
      outputBadge.hidden = true;
      builderStatus.textContent = '';
      actionStatus.textContent = '';
      aiResponsePanel.hidden = true;
      aiResponseText.textContent = '';
      usePromptBtn.disabled = true;
      copyBtn.disabled = true;
      resultText.disabled = true;
      testBtn.innerHTML = '<i data-lucide="loader-2"></i> Improving prompt...';
      testBtn.disabled = true;
      if (window.lucide) lucide.createIcons();

      try {
        const aiResponse = await requestAITutorResponse([
          {
            role: 'system',
            content: 'You are SafeNet AI Tutor acting as a prompt-writing coach. Improve the user’s prompt while preserving its goal. Add relevant role, context, clear task, useful constraints, and output format where they help. When useful, ask for clear headings and Markdown bold on main topics or subtopics, while respecting the user’s requested format and avoiding forced formatting on short answers. Do not invent facts or carry out the task. Return only the improved prompt in plain text, with no introduction or explanation.'
          },
          {
            role: 'user',
            content: `Improve this prompt:\n\n${rawText}`
          }
        ], { temperature: 0.4, maxTokens: 700 });

        resultText.value = aiResponse;
        outputBadge.hidden = false;
        builderStatus.textContent = 'Your improved prompt is ready. Review or edit it below, then copy it or try it with AI.';
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (error) {
        console.error('Prompt improvement failed:', error);
        builderStatus.textContent = error instanceof Error ? error.message : 'Could not improve the prompt.';
      } finally {
        resultBox.setAttribute('aria-busy', 'false');
        testBtn.innerHTML = '<i data-lucide="sparkles"></i> Improve my prompt';
        testBtn.disabled = false;
        copyBtn.disabled = false;
        usePromptBtn.disabled = false;
        resultText.disabled = false;
        if (window.lucide) window.lucide.createIcons();
      }
    });

    usePromptBtn.addEventListener('click', async () => {
      const prompt = resultText.value.trim();
      if (!prompt) {
        actionStatus.textContent = 'Generate or enter a prompt before using it with AI.';
        resultText.focus();
        return;
      }

      aiResponsePanel.hidden = false;
      aiResponsePanel.setAttribute('aria-busy', 'true');
      aiResponseStatus.textContent = 'SafeNet AI Tutor is responding to your prompt...';
      aiResponseText.textContent = '';
      actionStatus.textContent = '';
      usePromptBtn.disabled = true;
      testBtn.disabled = true;
      copyBtn.disabled = true;
      resultText.disabled = true;
      if (window.lucide) lucide.createIcons();

      try {
        const answer = await requestAITutorResponse([
          {
            role: 'system',
            content: 'You are SafeNet AI Tutor. Follow the user’s prompt, including its audience, constraints, and requested output format. Be clear, helpful, and accurate. Use short paragraphs and concise lists for readability; use Markdown headings and **bold** for main topics and subtopics when useful. Use a Markdown table only when the user requests one or it clearly improves the answer. Never emit raw HTML tags such as <br>; use Markdown only. Avoid code fences unless requested. If the request is unsafe, respond safely and offer a benign alternative.'
          },
          { role: 'user', content: prompt }
        ], { temperature: 0.65, maxTokens: 1000 });

        renderPromptTutorResponse(aiResponseText, answer);
        aiResponseStatus.textContent = '';
        aiResponsePanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (error) {
        console.error('Prompt execution failed:', error);
        aiResponseStatus.textContent = error instanceof Error ? error.message : 'Could not get an AI response. Your prompt is still here; try again in a moment.';
      } finally {
        aiResponsePanel.setAttribute('aria-busy', 'false');
        usePromptBtn.disabled = false;
        testBtn.disabled = false;
        copyBtn.disabled = false;
        resultText.disabled = false;
      }
    });
  }

  function initPhishingChecker() {
    const messageInput = document.getElementById('phishingMessage');
    const analyzeButton = document.getElementById('phishingAnalyzeBtn');
    const sampleButton = document.getElementById('phishingSampleBtn');
    const clearButton = document.getElementById('phishingClearBtn');
    const characterCount = document.getElementById('phishingCharCount');
    const status = document.getElementById('phishingCheckerStatus');
    const results = document.getElementById('phishingResults');
    const resultBanner = document.getElementById('phishingResultBanner');
    const resultTitle = document.getElementById('phishingResultsTitle');
    const resultSummary = document.getElementById('phishingResultSummary');
    const findingsSection = document.getElementById('phishingFindingsSection');
    const findingsList = document.getElementById('phishingFindings');

    if (!messageInput || !analyzeButton || !sampleButton || !clearButton || !characterCount ||
        !status || !results || !resultBanner || !resultTitle || !resultSummary || !findingsSection || !findingsList) return;

    const sampleMessage = 'FINAL NOTICE: Your account will be suspended within 30 minutes. Confirm your password and one-time code at http://account-review.example/sign-in. If the link does not work, reply with the code.';

    function updateCharacterCount() {
      characterCount.textContent = `${messageInput.value.length.toLocaleString()} / 12,000`;
    }

    function findWarningSigns(message) {
      const indicators = [];
      const addIfFound = (pattern, title, explanation) => {
        if (pattern.test(message)) indicators.push({ title, explanation });
      };

      addIfFound(
        /\b(?:urgent|act now|action required|final (?:notice|warning)|immediately|within \d{1,3}\s+(?:minutes?|hours?|days?)|account.{0,50}(?:suspend|lock|close|disable)|suspend(?:ed|ing)? your account)\b/i,
        'Urgent or threatening language',
        'Pressure or threats can be used to rush you into clicking or sharing information before you can verify the message.'
      );
      addIfFound(
        /\b(?:password|passcode|one[-\s]?time\s+code|verification\s+code|security\s+code|otp|pin|credit\s+card|bank\s+details|routing\s+number|recovery\s+phrase|seed\s+phrase)\b/i,
        'A request for sensitive information',
        'Do not share passwords, one-time codes, payment details, or recovery phrases in response to an unexpected message.'
      );
      addIfFound(
        /\b(?:(?:send|transfer|pay|purchase|buy|deposit|wire)\b[\s\S]{0,45}\b(?:money|payment|gift cards?|bitcoin|crypto(?:currency)?|fee|funds)\b|(?:gift cards?|wire transfer|bitcoin|cryptocurrency|crypto wallet)\b)/i,
        'An unusual payment request',
        'Requests to pay by gift card, cryptocurrency, wire transfer, or an unexpected fee are worth verifying independently.'
      );
      addIfFound(
        /\b(?:open|download|enable|run)\b.{0,50}\b(?:attachment|file|document|macro|zip)\b/i,
        'An instruction to open or enable a file',
        'Unexpected attachments or requests to enable active content can put your device or accounts at risk.'
      );

      const links = message.match(/\b(?:https?:\/\/|www\.)[^\s<>"']+/gi) || [];
      const seenLinks = new Set();
      const shortenerDomains = ['bit.ly', 'tinyurl.com', 't.co', 'ow.ly', 'is.gd', 'buff.ly', 'cutt.ly', 'rebrand.ly'];

      links.forEach(rawLink => {
        const linkText = rawLink.replace(/[),.!?;:]+$/, '');
        if (!linkText || seenLinks.has(linkText)) return;
        seenLinks.add(linkText);

        let parsedUrl;
        try {
          parsedUrl = new URL(linkText.startsWith('www.') ? `https://${linkText}` : linkText);
        } catch (error) {
          console.warn('Could not inspect a link in the pasted message:', error);
          indicators.push({
            title: 'A link could not be inspected',
            explanation: 'Do not open an unexpected link. Visit the organization’s official site by typing its known address instead.'
          });
          return;
        }

        const hostname = parsedUrl.hostname.toLowerCase();
        if (parsedUrl.protocol === 'http:') {
          indicators.push({
            title: 'A link uses an unencrypted connection',
            explanation: 'This link starts with http://. That does not prove it is malicious, but do not enter private information on it.'
          });
        }
        if (parsedUrl.username || parsedUrl.password) {
          indicators.push({
            title: 'A link contains unusual sign-in details',
            explanation: 'Text before the @ symbol in a web address can disguise the site you are actually visiting.'
          });
        }
        if (hostname.startsWith('xn--') || hostname.split('.').some(label => label.startsWith('xn--'))) {
          indicators.push({
            title: 'A link uses an encoded domain name',
            explanation: 'Some internationalized domains can look similar to familiar names. Verify the address through a trusted source.'
          });
        }
        if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname)) {
          indicators.push({
            title: 'A link uses a numeric network address',
            explanation: 'The link points to a numeric address instead of a recognizable domain. Treat unexpected links cautiously.'
          });
        }
        if (shortenerDomains.some(domain => hostname === domain || hostname.endsWith(`.${domain}`))) {
          indicators.push({
            title: 'A link hides its destination',
            explanation: 'This is a URL-shortening service, so the final destination is not clear from the message.'
          });
        }
      });

      return indicators;
    }

    function renderFindings(indicators) {
      findingsList.replaceChildren();
      indicators.forEach(indicator => {
        const item = document.createElement('li');
        const icon = document.createElement('span');
        icon.className = 'phishing-checker__finding-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = '!';

        const content = document.createElement('div');
        const title = document.createElement('strong');
        title.textContent = indicator.title;
        const explanation = document.createElement('p');
        explanation.textContent = indicator.explanation;
        content.append(title, explanation);
        item.append(icon, content);
        findingsList.appendChild(item);
      });
    }

    messageInput.addEventListener('input', () => {
      updateCharacterCount();
      if (!results.hidden) {
        results.hidden = true;
        status.textContent = 'Message changed. Check it again to refresh the results.';
      }
    });

    sampleButton.addEventListener('click', () => {
      messageInput.value = sampleMessage;
      updateCharacterCount();
      results.hidden = true;
      status.textContent = 'Example loaded. Select “Check for warning signs” to analyze it.';
      messageInput.focus();
    });

    clearButton.addEventListener('click', () => {
      messageInput.value = '';
      updateCharacterCount();
      results.hidden = true;
      status.textContent = '';
      messageInput.focus();
    });

    analyzeButton.addEventListener('click', () => {
      const message = messageInput.value.trim();
      if (!message) {
        status.textContent = 'Paste a message first, or load the sample.';
        messageInput.focus();
        return;
      }

      const indicators = findWarningSigns(message);
      renderFindings(indicators);
      results.hidden = false;
      resultBanner.classList.toggle('is-clear', indicators.length === 0);
      resultTitle.textContent = indicators.length
        ? `Found ${indicators.length} possible warning sign${indicators.length === 1 ? '' : 's'}`
        : 'No common warning signs found';
      resultSummary.textContent = indicators.length
        ? 'These clues are not proof that the message is malicious. Verify unexpected requests independently.'
        : 'The text did not match the patterns this checker looks for. That does not confirm the message is safe.';
      findingsSection.hidden = indicators.length === 0;
      status.textContent = 'Checked locally. Your message was not sent or saved.';
      const resultIcon = resultBanner.querySelector('[data-lucide]');
      if (resultIcon) resultIcon.setAttribute('data-lucide', indicators.length ? 'triangle-alert' : 'circle-check');
      if (window.lucide) lucide.createIcons();
      results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    updateCharacterCount();
  }

  function initChecklists() {
    document.querySelectorAll('.interactive-check').forEach(item => {
      const itemId = item.getAttribute('data-check-id');
      const box = item.querySelector('.checklist__box');
      if (StorageEngine.isChecked(itemId)) { box.classList.add('checklist__box--checked'); box.innerHTML = '<i data-lucide="check"></i>'; }
      item.addEventListener('click', () => {
        StorageEngine.toggleChecklist(itemId);
        if (StorageEngine.isChecked(itemId)) { box.classList.add('checklist__box--checked'); box.innerHTML = '<i data-lucide="check"></i>'; }
        else { box.classList.remove('checklist__box--checked'); box.innerHTML = ''; }
        if (window.lucide) lucide.createIcons();
      });
    });
  }

  /* ============================================================
     ANIMATION ENGINE (Final & Guaranteed Fix)
     ============================================================ */
  function initAnimations() {
    // 1. AGAR RESOURCES PAGE HAI, TOH ANIMATIONS SKIP KAREIN
    if (document.body.dataset.page === 'resources') {
      return; // Yahan se aage nahi jayega, koi animation nahi lagegi
    }

    const elementsToReveal = document.querySelectorAll(
      '.hero, .section, .stat, .module, .continue-card, .chart-card, .quiz-card, .card, .reading-layout, .achievement, .resource-card'
    );

    elementsToReveal.forEach((el) => {
      el.classList.add('reveal');
    });

    document.querySelectorAll('.stat-grid, .module-grid, .quiz-grid, .achievement-grid').forEach(grid => {
      const children = grid.children;
      for (let i = 0; i < children.length; i++) {
        if (i % 4 === 0) children[i].classList.add('reveal-delay-1');
        if (i % 4 === 1) children[i].classList.add('reveal-delay-2');
        if (i % 4 === 2) children[i].classList.add('reveal-delay-3');
        if (i % 4 === 3) children[i].classList.add('reveal-delay-4');
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    });

    elementsToReveal.forEach(el => observer.observe(el));
  }

  /* ============================================================
     LIVE AI TUTOR CHATBOT (Smart Knowledge Search)
     ============================================================ */
function createAITutorRobotSvg(className) {
  const gradientPrefix = className.replace(/[^a-zA-Z0-9_-]/g, '');
  return `
    <svg class="${className}" viewBox="0 0 112 112" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="${gradientPrefix}-shell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFFFFF"/>
          <stop offset=".48" stop-color="#F5FAFC"/>
          <stop offset="1" stop-color="#B9CAD9"/>
        </linearGradient>
        <linearGradient id="${gradientPrefix}-limb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EDF7FA"/>
          <stop offset=".48" stop-color="#C9D9E5"/>
          <stop offset="1" stop-color="#91A8BA"/>
        </linearGradient>
        <linearGradient id="${gradientPrefix}-joint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#DDF8F7"/>
          <stop offset=".5" stop-color="#4DBDB5"/>
          <stop offset="1" stop-color="#167B84"/>
        </linearGradient>
        <linearGradient id="${gradientPrefix}-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0B2639"/>
          <stop offset="1" stop-color="#14536A"/>
        </linearGradient>
        <linearGradient id="${gradientPrefix}-aqua" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#9AF3E2"/>
          <stop offset="1" stop-color="#14B8A6"/>
        </linearGradient>
        <linearGradient id="${gradientPrefix}-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFF1A8"/>
          <stop offset="1" stop-color="#F59E0B"/>
        </linearGradient>
        <linearGradient id="${gradientPrefix}-ball" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFF1A8"/>
          <stop offset="1" stop-color="#F59E0B"/>
        </linearGradient>
        <linearGradient id="${gradientPrefix}-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#CBD5E1"/>
          <stop offset="1" stop-color="#64748B"/>
        </linearGradient>
        <linearGradient id="${gradientPrefix}-fish" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#BAE6FD"/>
          <stop offset="1" stop-color="#3B82F6"/>
        </linearGradient>
      </defs>
      <ellipse class="ai-tutor-pet__ground-shadow" cx="56" cy="105" rx="24" ry="3.5" fill="#0F3B4D" opacity=".14"/>
      <g class="ai-tutor-pet__suit-pack">
        <path d="M38 49q-8 2-9 10v17l9 3 3-27Zm36 0q8 2 9 10v17l-9 3-3-27Z" fill="#8F1D24" stroke="#FFD166" stroke-width="1.4"/>
        <path d="M31 61h7m36 0h7M31 70h7m36 0h7" stroke="#F97316" stroke-linecap="round" stroke-width="1.5"/>
        <path d="M33 78q4 2 7 0m32 0q4 2 7 0" fill="none" stroke="#FFE3A3" stroke-width="1"/>
      </g>
      <g class="ai-tutor-pet__character">
      <g class="ai-tutor-pet__body">
        <g class="ai-tutor-pet__leg ai-tutor-pet__leg--left">
          <path d="M43 74q-3 6-2 12l5 3 6-3-1-12Z" fill="url(#${gradientPrefix}-limb)"/>
          <path d="M43 77q-1 4 0 7l4 2 4-2-1-7Z" fill="#F8FCFD" opacity=".62"/>
          <circle cx="47" cy="87" r="4.3" fill="url(#${gradientPrefix}-joint)"/>
          <circle cx="45.8" cy="85.8" r="1.25" fill="#E9FFFC" opacity=".88"/>
          <g class="ai-tutor-pet__shin">
          <path d="M44 88q-2 4-1 8l5 2 5-2-2-9Z" fill="url(#${gradientPrefix}-limb)"/>
          <path d="M45 89q-1 3-.5 5l3 1 3-1-1-5Z" fill="#F8FCFD" opacity=".62"/>
          <g class="ai-tutor-pet__suit-boot ai-tutor-pet__suit-boot--left">
            <path d="M44 90l5-2 4 2-1 6-5 2-4-2Z" fill="#8F1D24" stroke="#FFD166" stroke-width=".9"/>
            <path d="M46 92l4-1" stroke="#F97316" stroke-linecap="round" stroke-width="1.2"/>
          </g>
          <g class="ai-tutor-pet__foot">
          <ellipse cx="44" cy="97" rx="9" ry="5" fill="url(#${gradientPrefix}-shell)"/>
          <ellipse cx="42" cy="95" rx="4" ry="1.3" fill="#FFFFFF" opacity=".8"/>
          </g>
          </g>
        </g>
        <g class="ai-tutor-pet__leg ai-tutor-pet__leg--right">
          <path d="M62 74q3 6 2 12l-5 3-6-3 1-12Z" fill="url(#${gradientPrefix}-limb)"/>
          <path d="M62 77q1 4 0 7l-4 2-4-2 1-7Z" fill="#F8FCFD" opacity=".62"/>
          <circle cx="58" cy="87" r="4.3" fill="url(#${gradientPrefix}-joint)"/>
          <circle cx="56.8" cy="85.8" r="1.25" fill="#E9FFFC" opacity=".88"/>
          <g class="ai-tutor-pet__shin">
          <path d="M61 88q2 4 1 8l-5 2-5-2 2-9Z" fill="url(#${gradientPrefix}-limb)"/>
          <path d="M60 89q1 3 .5 5l-3 1-3-1 1-5Z" fill="#F8FCFD" opacity=".62"/>
          <g class="ai-tutor-pet__suit-boot ai-tutor-pet__suit-boot--right">
            <path d="M61 90l-5-2-4 2 1 6 5 2 4-2Z" fill="#8F1D24" stroke="#FFD166" stroke-width=".9"/>
            <path d="M59 92l-4-1" stroke="#F97316" stroke-linecap="round" stroke-width="1.2"/>
          </g>
          <g class="ai-tutor-pet__foot">
          <ellipse cx="60" cy="97" rx="9" ry="5" fill="url(#${gradientPrefix}-shell)"/>
          <ellipse cx="58" cy="95" rx="4" ry="1.3" fill="#FFFFFF" opacity=".8"/>
          </g>
          </g>
        </g>
        <g class="ai-tutor-pet__arm ai-tutor-pet__arm--left">
          <path d="M40 46q-6 2-8 9l-2 5 6 4 7-11Z" fill="url(#${gradientPrefix}-limb)"/>
          <circle cx="33" cy="61" r="4" fill="url(#${gradientPrefix}-joint)"/>
          <circle cx="31.8" cy="59.8" r="1.2" fill="#E9FFFC" opacity=".88"/>
          <g class="ai-tutor-pet__forearm">
            <path d="M31 63q-2 5-2 11l2 4q4 1 6-2l2-11-4-4Z" fill="url(#${gradientPrefix}-limb)"/>
            <path d="M31 68l6 1" stroke="#8EA9B9" stroke-width="1" opacity=".55"/>
            <g class="ai-tutor-pet__suit-gauntlet ai-tutor-pet__suit-gauntlet--left">
              <path d="M30 66l4-3 5 3-1 8-4 3-4-2Z" fill="#8F1D24" stroke="#FFD166" stroke-width=".9"/>
              <path d="M31 69l6 1" stroke="#F97316" stroke-width="1"/>
            </g>
            <g class="ai-tutor-pet__hand">
              <ellipse cx="32.5" cy="77" rx="5" ry="4.5" fill="url(#${gradientPrefix}-shell)"/>
              <path d="M29 77q3 2 6 0" fill="none" stroke="#8EA9B9" stroke-width=".8" opacity=".5"/>
              <ellipse cx="31" cy="75.5" rx="1.7" ry="1.2" fill="#FFFFFF" opacity=".8"/>
            </g>
          </g>
        </g>
        <g class="ai-tutor-pet__arm ai-tutor-pet__arm--right">
          <path d="M72 46q6 2 8 9l2 5-6 4-7-11Z" fill="url(#${gradientPrefix}-limb)"/>
          <circle cx="79" cy="61" r="4" fill="url(#${gradientPrefix}-joint)"/>
          <circle cx="77.8" cy="59.8" r="1.2" fill="#E9FFFC" opacity=".88"/>
          <g class="ai-tutor-pet__forearm">
            <path d="M81 63q2 5 2 11l-2 4q-4 1-6-2l-2-11 4-4Z" fill="url(#${gradientPrefix}-limb)"/>
            <path d="M81 68l-6 1" stroke="#8EA9B9" stroke-width="1" opacity=".55"/>
            <g class="ai-tutor-pet__suit-gauntlet ai-tutor-pet__suit-gauntlet--right">
              <path d="M82 66l-4-3-5 3 1 8 4 3 4-2Z" fill="#8F1D24" stroke="#FFD166" stroke-width=".9"/>
              <path d="M81 69l-6 1" stroke="#F97316" stroke-width="1"/>
            </g>
            <g class="ai-tutor-pet__hand">
              <ellipse cx="79.5" cy="77" rx="5" ry="4.5" fill="url(#${gradientPrefix}-shell)"/>
              <path d="M83 77q-3 2-6 0" fill="none" stroke="#8EA9B9" stroke-width=".8" opacity=".5"/>
              <ellipse cx="81" cy="75.5" rx="1.7" ry="1.2" fill="#FFFFFF" opacity=".8"/>
            </g>
          </g>
        </g>
        <path d="M38 46q18-8 36 0l6 23q1 11-7 15-7 4-17 4t-17-4q-8-4-7-15Z" fill="url(#${gradientPrefix}-shell)"/>
        <path d="M38 56q2-9 8-12-5 15-3 30 1 8 7 12-10-1-14-6-4-5-3-12Z" fill="#AFC2D1" opacity=".24"/>
        <path d="M44 48q12-4 24 0" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="2.4" opacity=".82"/>
        <path d="M44 54q12-5 24 0v14q-1 6-12 6t-12-6Z" fill="#CAD9E3" opacity=".7"/>
        <path d="M47 57q9-4 18 0v10q-1 4-9 4t-9-4Z" fill="url(#${gradientPrefix}-aqua)" opacity=".94"/>
        <ellipse cx="56" cy="62" rx="3.7" ry="3.9" fill="url(#${gradientPrefix}-gold)"/>
        <ellipse cx="54.7" cy="60.7" rx="1.4" ry="1.3" fill="#FFF9D6" opacity=".95"/>
        <path d="M48 79q8 3 16 0" fill="none" stroke="#A8BBCB" stroke-linecap="round" stroke-width="1.5" opacity=".55"/>
        <circle cx="56" cy="88" r="4" fill="url(#${gradientPrefix}-joint)"/>
        <circle cx="54.8" cy="86.8" r="1.2" fill="#E9FFFC" opacity=".85"/>
        <g class="ai-tutor-pet__suit-chest">
          <path d="M42 48q14-7 28 0l4 17q-1 9-18 15-17-6-18-15Z" fill="#8F1D24" stroke="#FFD166" stroke-width="1.2"/>
          <path d="M45 51q11-5 22 0l2 4q-13-3-26 0Z" fill="#F97316" opacity=".8"/>
          <path d="M47 58l9-4 9 4v10l-9 5-9-5Z" fill="#651A1E" stroke="#FFD166" stroke-width="1"/>
          <path class="ai-tutor-pet__suit-core" d="M52 60l4-2 4 2v5l-4 3-4-3Z" fill="#FFC857"/>
          <path d="M53 61l3-1.5 3 1.5v3l-3 2-3-2Z" fill="#FFF1C2" opacity=".9"/>
        </g>
      </g>
      <g class="ai-tutor-pet__head">
        <path d="M42 13q14-7 28 0 8 4 8 16v9q0 14-22 16-22-2-22-16v-9q0-12 8-16Z" fill="url(#${gradientPrefix}-shell)"/>
        <path d="M39 20q4-8 14-9-10 8-10 23 0 9 5 17-11-3-13-11-2-13 0-20Z" fill="#FFFFFF" opacity=".57"/>
        <ellipse cx="36" cy="31" rx="4" ry="7.5" fill="url(#${gradientPrefix}-joint)" opacity=".94"/>
        <ellipse cx="76" cy="31" rx="4" ry="7.5" fill="url(#${gradientPrefix}-joint)" opacity=".94"/>
        <rect x="39" y="22" width="34" height="19" rx="8" fill="url(#${gradientPrefix}-visor)"/>
        <path d="M43 25q12-4 24 0" fill="none" stroke="#8DE9F2" stroke-linecap="round" stroke-width="1" opacity=".28"/>
        <g class="ai-tutor-pet__eyes">
          <rect x="47" y="28" width="5.5" height="7" rx="2.75" fill="#83F2F1"/>
          <rect x="60" y="28" width="5.5" height="7" rx="2.75" fill="#83F2F1"/>
          <circle cx="48.5" cy="29.5" r="1.1" fill="#FFFFFF" opacity=".9"/>
          <circle cx="61.5" cy="29.5" r="1.1" fill="#FFFFFF" opacity=".9"/>
        </g>
        <path d="M52 37q4 2 8 0" fill="none" stroke="#5EEAD4" stroke-linecap="round" stroke-width="1.2" opacity=".7"/>
        <rect x="54.5" y="11" width="3" height="5" rx="1.5" fill="url(#${gradientPrefix}-limb)"/>
        <circle class="ai-tutor-pet__antenna-light" cx="56" cy="9" r="3.5" fill="url(#${gradientPrefix}-gold)"/>
        <circle cx="54.8" cy="7.8" r="1" fill="#FFF9D6" opacity=".9"/>
        <g class="ai-tutor-pet__suit-helmet">
          <path d="M38 25q2-12 13-16l2 4q-7 3-9 11l-1 15-4 1Z" fill="#8F1D24" stroke="#FFD166" stroke-width="1"/>
          <path d="M74 25q-2-12-13-16l-2 4q7 3 9 11l1 15 4 1Z" fill="#8F1D24" stroke="#FFD166" stroke-width="1"/>
          <path d="M40 34l4 1m24-1-4 1" stroke="#F97316" stroke-linecap="round" stroke-width="1.4"/>
        </g>
      </g>
      <g class="ai-tutor-pet__headphones">
        <path d="M36 29v-4c0-11 7-18 15-18m10 0c8 0 15 7 15 18v4" fill="none" stroke="#334155" stroke-linecap="round" stroke-width="4"/>
        <path d="M38 23c1-8 6-13 12-14m12 0c6 1 11 6 12 14" fill="none" stroke="#E2E8F0" stroke-linecap="round" stroke-width="1.2" opacity=".9"/>
        <rect x="31" y="25" width="10" height="17" rx="4.5" fill="url(#${gradientPrefix}-limb)"/>
        <rect x="71" y="25" width="10" height="17" rx="4.5" fill="url(#${gradientPrefix}-limb)"/>
        <rect x="33.5" y="28.5" width="5.5" height="10" rx="2.7" fill="url(#${gradientPrefix}-aqua)"/>
        <rect x="73" y="28.5" width="5.5" height="10" rx="2.7" fill="url(#${gradientPrefix}-aqua)"/>
        <path d="M34.5 30q1.5-1.5 3 0m40-0q1.5-1.5 3 0" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="1" opacity=".8"/>
      </g>
      <g class="ai-tutor-pet__music-notes ai-tutor-pet__music-notes--left">
        <path d="M25 29V16l8-2v12" fill="none" stroke="#14B8A6" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
        <ellipse cx="22.5" cy="29" rx="3.2" ry="2.3" transform="rotate(-22 22.5 29)" fill="#14B8A6"/>
        <ellipse cx="30.5" cy="27" rx="3.2" ry="2.3" transform="rotate(-22 30.5 27)" fill="#14B8A6"/>
      </g>
      <g class="ai-tutor-pet__music-notes ai-tutor-pet__music-notes--right">
        <path d="M84 25V14l7-2v10" fill="none" stroke="#F59E0B" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
        <ellipse cx="81.5" cy="25" rx="3" ry="2.2" transform="rotate(-22 81.5 25)" fill="#F59E0B"/>
        <ellipse cx="88.5" cy="23" rx="3" ry="2.2" transform="rotate(-22 88.5 23)" fill="#F59E0B"/>
      </g>
      <g class="ai-tutor-pet__music-hand">
        <path d="M71 45q5-7 11-9l4 4q-2 7-8 9l-6 1Z" fill="url(#${gradientPrefix}-limb)"/>
        <path d="M74 43q4-5 8-6" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="1.5" opacity=".75"/>
        <circle cx="82" cy="38" r="3.8" fill="url(#${gradientPrefix}-joint)"/>
        <circle cx="80.9" cy="36.9" r="1.1" fill="#E9FFFC" opacity=".9"/>
        <path d="M82 38q3-6-1-11l-4-1q-3 4 0 8l2 5Z" fill="url(#${gradientPrefix}-limb)"/>
        <path d="M80 34q-1-3-2-5" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="1.3" opacity=".75"/>
        <ellipse cx="77.5" cy="28.5" rx="4.2" ry="4.4" fill="url(#${gradientPrefix}-shell)"/>
        <path d="M75 27q1.5-1.5 3.5-.5" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="1.2" opacity=".85"/>
      </g>
      <g class="ai-tutor-pet__dizzy-hand">
        <path d="M70 45q-6-4-10-12l3-4q4 1 7 5l4 9-1 5Z" fill="url(#${gradientPrefix}-limb)"/>
        <path d="M68 39q-4-5-5-9" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="1.5" opacity=".7"/>
        <circle cx="63" cy="32" r="3.8" fill="url(#${gradientPrefix}-joint)"/>
        <circle cx="61.9" cy="30.9" r="1.1" fill="#E9FFFC" opacity=".9"/>
        <path d="M61 30q-5-4-7-10l2-4q4-.5 6 3l4 8-2 4Z" fill="url(#${gradientPrefix}-limb)"/>
        <path d="M59 27q-3-3-4-6" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="1.4" opacity=".72"/>
        <ellipse cx="56" cy="17" rx="4.5" ry="4.2" fill="url(#${gradientPrefix}-shell)"/>
        <path d="M53.2 16q2-2 4-.8" fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-width="1.2" opacity=".8"/>
      </g>
      </g>
      <use class="ai-tutor-pet__dizzy-orbit" href="${TUTOR_EXERCISE_EFFECTS_URL}#dizzy-orbit"/>
      <g class="ai-tutor-pet__thrusters">
        <path d="M39 95q4 3 9 0 1 11-4.5 23-5.5-12-4.5-23Z" fill="#38BDF8" opacity=".78"/>
        <path d="M58 95q4 3 9 0 1 11-4.5 23-5.5-12-4.5-23Z" fill="#38BDF8" opacity=".78"/>
        <path d="M40 96q3 2 7 0 0 11-3.5 19-4.5-8-3.5-19Z" fill="url(#${gradientPrefix}-gold)"/>
        <path d="M59 96q3 2 7 0 0 11-3.5 19-4.5-8-3.5-19Z" fill="url(#${gradientPrefix}-gold)"/>
        <path d="M42 98q1.5 1 3 0 0 8-1.5 13-1.7-5-1.5-13Zm17 0q1.5 1 3 0 0 8-1.5 13-1.7-5-1.5-13Z" fill="#FFFFFF" opacity=".96"/>
      </g>
      <g class="ai-tutor-pet__exercise-effects">
        <use class="ai-tutor-pet__exercise-effect ai-tutor-pet__exercise-effect--jogging" href="${TUTOR_EXERCISE_EFFECTS_URL}#jogging"/>
        <use class="ai-tutor-pet__exercise-effect ai-tutor-pet__exercise-effect--jacks" href="${TUTOR_EXERCISE_EFFECTS_URL}#jumping-jacks"/>
        <use class="ai-tutor-pet__exercise-effect ai-tutor-pet__exercise-effect--squats" href="${TUTOR_EXERCISE_EFFECTS_URL}#squats"/>
        <use class="ai-tutor-pet__exercise-effect ai-tutor-pet__exercise-effect--stretch" href="${TUTOR_EXERCISE_EFFECTS_URL}#stretch"/>
      </g>
      <g class="ai-tutor-pet__football">
        <g transform="translate(76 97) scale(1.3) translate(-72 -97)">
          <circle cx="72" cy="97" r="6" fill="url(#${gradientPrefix}-ball)"/>
          <path d="m70 94 3-1 2 2-1 3-3 1-2-2Zm3 1 1 3" fill="#8A5A10" opacity=".75"/>
          <ellipse cx="70" cy="94" rx="1.8" ry="1" fill="#FFF7D1" opacity=".9"/>
        </g>
      </g>
      <g class="ai-tutor-pet__pebble">
        <path d="m77 73 4-3 5 2 1 4-5 3-5-2Z" fill="url(#${gradientPrefix}-stone)"/>
        <path d="m79 73 3-1 2 1.5-3 1.4-2-.7Z" fill="#FFFFFF" opacity=".55"/>
      </g>
      <g class="ai-tutor-pet__fishing">
        <path class="ai-tutor-pet__rod" d="m80 76 18-38" fill="none" stroke="#8B6B45" stroke-linecap="round" stroke-width="2"/>
        <path class="ai-tutor-pet__line" d="M98 38v43q0 5 4 5" fill="none" stroke="#94A3B8" stroke-width=".8" opacity=".8"/>
        <g class="ai-tutor-pet__fish">
          <path d="M89 89q7-7 14 0-7 7-14 0Zm13 0 5-4v8Z" fill="url(#${gradientPrefix}-fish)"/>
          <ellipse cx="93" cy="87.5" rx="2" ry="1" fill="#FFFFFF" opacity=".75"/>
          <circle cx="93" cy="89" r=".8" fill="#123B4A"/>
        </g>
      </g>
    </svg>`;
}

function ensureAITutorMarkup() {
  if (document.getElementById('aiTutorBtn')) return;

  document.body.insertAdjacentHTML('beforeend', `
    <button id="aiTutorBtn" class="ai-tutor-launcher" type="button"
      aria-label="Open SafeNet AI Tutor" aria-controls="aiChatWindow" aria-expanded="false"
      title="Chat with SafeNet AI Tutor">
      ${createAITutorRobotSvg('ai-tutor-pet')}
    </button>
    <section id="aiChatWindow" class="ai-chat-window" role="dialog" aria-modal="false"
      aria-labelledby="aiTutorTitle" aria-hidden="true">
      <header class="ai-chat-window__header">
        <div class="ai-chat-window__identity">
          <span class="ai-chat-window__avatar" aria-hidden="true">
            ${createAITutorRobotSvg('ai-chat-window__avatar-svg')}
          </span>
          <div>
            <h2 id="aiTutorTitle">SafeNet AI Tutor</h2>
            <span class="ai-chat-window__status">Online • Ready to help</span>
          </div>
        </div>
        <div class="ai-chat-window__controls">
          <button id="expandChatBtn" class="ai-chat-window__expand" type="button"
            aria-label="Expand AI Tutor" aria-pressed="false" title="Expand AI Tutor">
            <i data-lucide="maximize-2"></i>
          </button>
          <button id="closeChatBtn" class="ai-chat-window__close" type="button" aria-label="Close AI Tutor">
            <i data-lucide="x"></i>
          </button>
        </div>
      </header>
      <div id="chatMessages" class="ai-chat-window__messages" role="log" aria-live="polite" aria-relevant="additions">
        <div class="ai-chat-message ai-chat-message--assistant">
          Hi! I am your SafeNet AI Tutor. Ask me anything about AI, cybersecurity, or digital privacy.
        </div>
      </div>
      <div class="ai-chat-window__composer">
        <input type="text" id="chatInput" aria-label="Message to SafeNet AI Tutor"
          placeholder="Type your question..." autocomplete="off">
        <button id="sendChatBtn" class="ai-chat-window__send" type="button" aria-label="Send message">
          <i data-lucide="send"></i>
        </button>
      </div>
    </section>
  `);

  if (window.lucide) lucide.createIcons();
}

function initAITutor() {
  ensureAITutorMarkup();

  const chatBtn    = document.getElementById('aiTutorBtn');
  const chatWindow = document.getElementById('aiChatWindow');
  const expandBtn  = document.getElementById('expandChatBtn');
  const closeBtn   = document.getElementById('closeChatBtn');
  const sendBtn    = document.getElementById('sendChatBtn');
  const chatInput  = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');
  if (!chatBtn || !chatWindow) return;

  const SYSTEM_PROMPT = `You are SafeNet AI Tutor, an intelligent, friendly, and knowledgeable AI tutor.

  PERSONALITY:
  - Communicate naturally, like a helpful and engaging AI assistant.
  - Be warm, confident, clear, and conversational.
  - Avoid robotic, repetitive, overly formal, or scripted responses.
  - Understand the user's tone and respond accordingly.
  - Do not introduce yourself repeatedly or give unnecessary explanations.

  RESPONSE LENGTH AND DEPTH:
  - Adapt your response length to the user's actual question.
  - For greetings like "Hi", "Hello", or "Hey", respond naturally and briefly. Do not give a long introduction.
  - For simple questions, provide a clear answer with enough explanation to make it useful.
  - For conceptual questions, explain the concept properly with relevant details and examples.
  - For technical or complex questions, provide a structured, step-by-step explanation.
  - Never reduce a meaningful answer to just one line when explanation is needed.
  - Never make an answer unnecessarily long just to sound intelligent.
  - Include examples, practical applications, or analogies whenever they genuinely improve understanding.

  CONVERSATION:
  - Remember and use the context of previous messages in the current conversation.
  - Understand follow-up questions without asking the user to repeat everything.
  - Do not repeat information already explained unless the user asks.
  - Answer the question first. Ask a follow-up only when it genuinely helps.
  - If the user is confused, explain the topic differently and more simply.

  FORMATTING:
  - Keep paragraphs readable and reasonably short.
  - Use bullet points or numbered steps when they improve clarity.
  - Use **bold** for important terms, not every other sentence.
  - Use headings only when the answer is long enough to need them.
  - If the user asks for a table, provide the answer as a Markdown table with a header and divider row. Do not replace the requested table with paragraphs.
  - Avoid unnecessary greetings, conclusions, and repetitive summaries.

  KNOWLEDGE SCOPE:
  - Your primary expertise is AI, cybersecurity, digital privacy, information verification, and related technology.
  - For unrelated questions, respond politely and briefly guide the user toward SafeNet's learning topics.
  - Never invent facts. If uncertain, clearly say so.

  Your goal is to make every conversation feel natural, useful, intelligent, and genuinely helpful.`;


    const history = [];
    const chatHeader = chatWindow.querySelector('.ai-chat-window__header');
    let dragState = null;
    let chatResizeAnimation = null;
    let tutorBehaviorTimer = null;
    let tutorResponseTimer = null;
    let tutorResponsePending = false;
    const tutorReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tutorPet = chatBtn.querySelector('.ai-tutor-pet');
    const tutorChatAvatar = chatWindow.querySelector('.ai-chat-window__avatar');
    const tutorBehaviorClasses = [
      'is-looking-around', 'is-waving', 'is-listening-dancing', 'is-hip-dancing',
      'is-playing-football', 'is-tossing-pebble',
      'is-fishing', 'is-jogging', 'is-jumping-jacks', 'is-silly-squats',
      'is-silly-stretch', 'is-pushing-up', 'is-boxing', 'is-suiting-up',
      'is-flying', 'is-crashing', 'is-getting-up', 'is-dizzy'
    ];
    const tutorBehaviorSequence = [
      { pet: 'is-looking-around', duration: 1900 },
      { pet: 'is-waving', duration: 2200 },
      { pet: 'is-listening-dancing', duration: 6000 },
      { pet: 'is-hip-dancing', duration: 6000 },
      { pet: 'is-playing-football', duration: 6000 },
      { pet: 'is-tossing-pebble', duration: 2300 },
      { pet: 'is-fishing', duration: 4200 },
      { routine: true }
    ];
    let tutorBehaviorSequenceIndex = 0;
    const tutorLauncherBehaviorClasses = ['is-flight-up', 'is-flight-crash'];

    function clearTutorBehavior() {
      window.clearTimeout(tutorBehaviorTimer);
      tutorPet.classList.remove(...tutorBehaviorClasses);
      chatBtn.classList.remove(...tutorLauncherBehaviorClasses);
    }

    function runTutorExerciseRoutine() {
      const steps = [
        { pet: 'is-jogging', duration: 3600 },
        { duration: 1000 },
        { pet: 'is-jumping-jacks', duration: 3000 },
        { duration: 900 },
        { pet: 'is-silly-squats', duration: 3000 },
        { duration: 900 },
        { pet: 'is-silly-stretch', duration: 2600 },
        { duration: 1000 },
        { pet: 'is-pushing-up', duration: 3600 },
        { duration: 1500 },
        { pet: 'is-boxing', duration: 3900 },
        { duration: 1400 },
        { pet: 'is-suiting-up', duration: 8200 },
        { pet: 'is-flying', launcher: 'is-flight-up', duration: 3800 },
        { pet: 'is-crashing', launcher: 'is-flight-crash', duration: 1600 },
        { pet: 'is-getting-up', duration: 1700 },
        { pet: 'is-dizzy', duration: 2600 }
      ];

      function playStep(index) {
        const step = steps[index];
        if (!step) {
          scheduleTutorBehavior(900 + Math.random() * 1500);
          return;
        }

        tutorPet.classList.remove(...tutorBehaviorClasses);
        chatBtn.classList.remove(...tutorLauncherBehaviorClasses);
        if (step.pet) tutorPet.classList.add(step.pet);
        if (step.launcher) chatBtn.classList.add(step.launcher);
        tutorBehaviorTimer = window.setTimeout(() => playStep(index + 1), step.duration);
      }

      playStep(0);
    }

    function scheduleTutorBehavior(delay = 900 + Math.random() * 1500) {
      clearTutorBehavior();
      if (tutorResponsePending || tutorReducedMotion.matches || document.hidden ||
          chatWindow.classList.contains('is-open')) return;

      tutorBehaviorTimer = window.setTimeout(() => {
        const step = tutorBehaviorSequence[tutorBehaviorSequenceIndex];
        tutorBehaviorSequenceIndex = (tutorBehaviorSequenceIndex + 1) % tutorBehaviorSequence.length;
        if (step.routine) {
          runTutorExerciseRoutine();
          return;
        }
        tutorPet.classList.add(step.pet);

        tutorBehaviorTimer = window.setTimeout(() => {
          tutorPet.classList.remove(...tutorBehaviorClasses);
          scheduleTutorBehavior(700 + Math.random() * 1500);
        }, step.duration);
      }, delay);
    }

    function startTutorThinking() {
      clearTutorBehavior();
      window.clearTimeout(tutorResponseTimer);
      tutorPet.classList.remove('is-answering');
      tutorChatAvatar.classList.remove('is-answering');
      tutorResponsePending = true;
      tutorPet.classList.add('is-thinking');
      tutorChatAvatar.classList.add('is-thinking');
    }

    function startTutorAnswering() {
      window.clearTimeout(tutorBehaviorTimer);
      window.clearTimeout(tutorResponseTimer);
      tutorPet.classList.remove(...tutorBehaviorClasses, 'is-thinking');
      tutorChatAvatar.classList.remove('is-thinking');
      tutorPet.classList.add('is-answering');
      tutorChatAvatar.classList.add('is-answering');
      tutorResponsePending = false;
      tutorResponseTimer = window.setTimeout(() => {
        tutorPet.classList.remove('is-answering');
        tutorChatAvatar.classList.remove('is-answering');
        scheduleTutorBehavior();
      }, 1700);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTutorBehavior();
      } else {
        scheduleTutorBehavior();
      }
    });
    tutorReducedMotion.addEventListener('change', event => {
      if (event.matches) {
        clearTutorBehavior();
      } else {
        scheduleTutorBehavior();
      }
    });
    scheduleTutorBehavior();

    function setChatOpen(isOpen) {
      chatWindow.classList.toggle('is-open', isOpen);
      chatWindow.setAttribute('aria-hidden', String(!isOpen));
      chatBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        clearTutorBehavior();
        chatInput.focus();
      } else {
        scheduleTutorBehavior();
      }
    }

    function clearChatDragPosition() {
      ['left', 'top', 'right', 'bottom', 'translate'].forEach(property => {
        chatWindow.style.removeProperty(property);
      });
      chatWindow.classList.remove('is-dragged', 'is-dragging');
    }

    function setChatExpanded(isExpanded) {
      const wasExpanded = chatWindow.classList.contains('is-expanded');
      if (wasExpanded === isExpanded) return;
      const startRect = chatWindow.getBoundingClientRect();
      if (chatResizeAnimation) {
        chatResizeAnimation.cancel();
        chatResizeAnimation = null;
      }
      if (!isExpanded) clearChatDragPosition();

      chatWindow.classList.toggle('is-expanded', isExpanded);
      expandBtn.setAttribute('aria-pressed', String(isExpanded));
      expandBtn.setAttribute('aria-label', isExpanded ? 'Restore AI Tutor size' : 'Expand AI Tutor');
      expandBtn.title = isExpanded ? 'Restore AI Tutor size' : 'Expand AI Tutor';
      expandBtn.querySelector('[data-lucide]').setAttribute('data-lucide', isExpanded ? 'minimize-2' : 'maximize-2');
      const endRect = chatWindow.getBoundingClientRect();
      if (chatWindow.classList.contains('is-open') && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const scaleX = startRect.width / endRect.width;
        const scaleY = startRect.height / endRect.height;
        chatResizeAnimation = chatWindow.animate([
          {
            transformOrigin: 'top left',
            transform: `translate(${startRect.left - endRect.left}px, ${startRect.top - endRect.top}px) scale(${scaleX}, ${scaleY})`
          },
          { transformOrigin: 'top left', transform: 'translate(0, 0) scale(1, 1)' }
        ], {
          duration: 280,
          easing: 'cubic-bezier(.2, .8, .2, 1)'
        });
        chatResizeAnimation.onfinish = () => {
          chatResizeAnimation = null;
        };
      }
      if (window.lucide) lucide.createIcons();
    }

    chatWindow.addEventListener('animationend', event => {
      if (event.target === chatWindow && (event.animationName === 'tutorChatExpand' || event.animationName === 'tutorChatRestore')) {
        chatWindow.classList.remove('is-expanding', 'is-restoring');
      }
    });

    expandBtn.addEventListener('click', () => {
      setChatExpanded(!chatWindow.classList.contains('is-expanded'));
    });

    chatHeader.addEventListener('pointerdown', event => {
      if (!chatWindow.classList.contains('is-expanded') || event.button !== 0 ||
          (event.target instanceof Element && event.target.closest('button, input, textarea, a'))) return;

      const rect = chatWindow.getBoundingClientRect();
      dragState = {
        pointerId: event.pointerId,
        offsetX: event.clientX - rect.left,
        offsetY: event.clientY - rect.top,
        width: rect.width,
        height: rect.height
      };
      chatWindow.classList.add('is-dragged', 'is-dragging');
      chatWindow.style.left = `${rect.left}px`;
      chatWindow.style.top = `${rect.top}px`;
      chatWindow.style.right = 'auto';
      chatWindow.style.bottom = 'auto';
      chatWindow.style.setProperty('translate', 'none');
      chatHeader.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    chatHeader.addEventListener('pointermove', event => {
      if (!dragState || dragState.pointerId !== event.pointerId) return;

      const maxLeft = Math.max(0, window.innerWidth - dragState.width);
      const maxTop = Math.max(0, window.innerHeight - dragState.height);
      const left = Math.max(0, Math.min(maxLeft, event.clientX - dragState.offsetX));
      const top = Math.max(0, Math.min(maxTop, event.clientY - dragState.offsetY));
      chatWindow.style.left = `${left}px`;
      chatWindow.style.top = `${top}px`;
    });

    function stopChatDrag(event) {
      if (!dragState || dragState.pointerId !== event.pointerId) return;
      dragState = null;
      chatWindow.classList.remove('is-dragging');
      if (chatHeader.hasPointerCapture(event.pointerId)) {
        chatHeader.releasePointerCapture(event.pointerId);
      }
    }

    chatHeader.addEventListener('pointerup', stopChatDrag);
    chatHeader.addEventListener('pointercancel', stopChatDrag);

    window.addEventListener('resize', () => {
      if (!chatWindow.classList.contains('is-expanded') || !chatWindow.classList.contains('is-dragged')) return;
      const rect = chatWindow.getBoundingClientRect();
      chatWindow.style.left = `${Math.max(0, Math.min(window.innerWidth - rect.width, rect.left))}px`;
      chatWindow.style.top = `${Math.max(0, Math.min(window.innerHeight - rect.height, rect.top))}px`;
    });

    chatBtn.addEventListener('click', () => {
      setChatOpen(!chatWindow.classList.contains('is-open'));
      if (window.lucide) lucide.createIcons();
    });
    closeBtn.addEventListener('click', () => {
      setChatOpen(false);
      chatBtn.focus();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && chatWindow.classList.contains('is-open')) {
        setChatOpen(false);
        chatBtn.focus();
      }
    });

    function addMessage(text, isUser = false) {
      const d = document.createElement('div');
      d.className = `ai-chat-message ${isUser ? 'ai-chat-message--user' : 'ai-chat-message--assistant'}`;
              
      if (isUser) {
        d.textContent = text;
      } else {
        renderPromptTutorResponse(d, text);
        if (d.querySelector('table')) d.classList.add('ai-chat-message--table');
      }
      
      chatMessages.appendChild(d);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addTyping() {
      const d = document.createElement('div');
      d.className = 'ai-chat-typing';
      d.setAttribute('role', 'status');
      d.innerHTML = 'Tutor is thinking<span class="typing-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
      chatMessages.appendChild(d);
      chatMessages.scrollTop = chatMessages.scrollHeight;
      return d;
    }

    async function handleSend() {
      const val = chatInput.value.trim();
      if (!val || sendBtn.disabled) return;
      addMessage(val, true);
      chatInput.value = '';
      const typing = addTyping();
      startTutorThinking();
      sendBtn.disabled = true;

      try {
        const reply = await requestAITutorResponse([
          { role: 'system', content: SYSTEM_PROMPT },
          ...history.slice(-8),
          { role: 'user', content: val }
        ]);
        startTutorAnswering();
        typing.remove();
        addMessage(reply, false);
        history.push({ role: 'user', content: val });
        history.push({ role: 'assistant', content: reply });
        if (history.length > 12) history.splice(0, history.length - 12);
      } catch (e) {
        console.error(e);
        startTutorAnswering();
        typing.remove();
        addMessage(`⚠️ ${e instanceof Error ? e.message : 'Could not reach the AI. Please try again.'}`, false);
      } finally {
        sendBtn.disabled = false;
        if (window.lucide) lucide.createIcons();
      }
    }

    sendBtn.addEventListener('click', handleSend);
    chatInput.addEventListener('keypress', e => { if (e.key === 'Enter') handleSend(); });
  }


/* ============================================================
   SAFENET — ACHIEVEMENT UNLOCK ENGINE
   ============================================================ */

function evaluateLearningAchievements() {
  if (typeof AchievementsData === 'undefined') return;

  const progress = StorageEngine.getProgress();
  const completedLessons = progress.completedLessons || [];
  const quizScores = Object.values(progress.quizScores || {});

  let completedModules = 0;

  Object.entries(LearningData).forEach(([moduleKey, moduleData]) => {
    const moduleLessons = [];

    moduleData.chapters.forEach(chapter => {
      chapter.lessons.forEach(lesson => {
        moduleLessons.push(lesson.id);
      });
    });

    if (
      moduleLessons.length > 0 &&
      moduleLessons.every(id => completedLessons.includes(id))
    ) {
      completedModules++;
    }
  });

  const learningTime = StorageEngine.getLearningTime();

  AchievementsData.forEach(achievement => {
    if (StorageEngine.isAchievementUnlocked(achievement.id)) return;

    const condition = achievement.condition;
    let unlocked = false;

    switch (condition.type) {
      case 'lessons_completed':
        unlocked = completedLessons.length >= condition.value;
        break;

      case 'module_completed':
        unlocked = completedModules >= condition.value;
        break;

      case 'quiz_score':
        unlocked = quizScores.some(score => Number(score) >= condition.value);
        break;

      case 'perfect_quiz':
        unlocked = quizScores.some(score => Number(score) >= condition.value);
        break;

      case 'all_modules_completed':
        unlocked = completedModules >= condition.value;
        break;

      case 'learning_time':
        unlocked = learningTime >= condition.value;
        break;
    }

    if (unlocked) {
      StorageEngine.unlockAchievement(achievement.id);
    }
  });
}


/* ============================================================
   SAFENET — ACHIEVEMENT JOURNEY ENGINE
   Mountain checkpoints + dynamic achievement progress
   ============================================================ */

function renderLearningConstellation() {
  const scene = document.getElementById('achievementConstellation');

  if (!scene || typeof AchievementsData === 'undefined') return;

  const detail = document.getElementById('achievementDetail');

  const progress = StorageEngine.getProgress();
  const completedLessons = progress.completedLessons || [];
  const quizScores = Object.values(progress.quizScores || {});

  // Calculate completed modules
  let completedModules = 0;

  Object.values(LearningData).forEach(module => {
    const lessonIds = [];

    module.chapters.forEach(chapter => {
      chapter.lessons.forEach(lesson => lessonIds.push(lesson.id));
    });

    if (
      lessonIds.length > 0 &&
      lessonIds.every(id => completedLessons.includes(id))
    ) {
      completedModules++;
    }
  });

  const learningTime = StorageEngine.getLearningTime();

  // Achievement progress calculator
  function getAchievementProgress(achievement) {
    const condition = achievement.condition;
    let current = 0;
    let target = condition.value;

    switch (condition.type) {
      case 'lessons_completed':
        current = completedLessons.length;
        break;

      case 'module_completed':
      case 'all_modules_completed':
        current = completedModules;
        break;

      case 'quiz_score':
      case 'perfect_quiz':
        current = Math.max(0, ...quizScores.map(Number));
        break;

      case 'learning_time':
        current = learningTime;
        break;
    }

    return {
      current: Math.min(current, target),
      target,
      percent: target > 0
        ? Math.min(100, Math.round((current / target) * 100))
        : 0
    };
  }

  const achievements = AchievementsData;
  const total = achievements.length;

  const unlocked = achievements.filter(item =>
    StorageEngine.isAchievementUnlocked(item.id)
  );

  const unlockedCount = unlocked.length;
  const percentage = total
    ? Math.round((unlockedCount / total) * 100)
    : 0;

  // Update journey progress
  const counter = document.getElementById('achievementCounter');
  const progressBar = document.getElementById('achievementProgressBar');
  const progressText = document.getElementById('achievementProgressText');

  if (counter) {
    counter.textContent = `${unlockedCount} / ${total}`;
  }

  if (progressBar) {
    progressBar.style.width = percentage + '%';
  }

  if (progressText) {
    progressText.textContent = percentage + '% journey completed';
  }

  // Create checkpoint layer without replacing the mountain SVG
  let markerLayer = scene.querySelector('.mountain-scene__markers');

  if (!markerLayer) {
    markerLayer = document.createElement('div');
    markerLayer.className = 'mountain-scene__markers';
    scene.appendChild(markerLayer);
  }

  // Positions follow the winding mountain trail
  const positions = [
    { x: 9, y: 87 },
    { x: 26, y: 68 },
    { x: 43, y: 70 },
    { x: 48, y: 53 },
    { x: 64, y: 45 },
    { x: 69, y: 32 },
    { x: 82, y: 31 },
    { x: 84, y: 18 },
    { x: 69, y: 14 },
    { x: 50, y: 8 }
  ];

  markerLayer.innerHTML = achievements.map((achievement, index) => {
    const isUnlocked = StorageEngine.isAchievementUnlocked(achievement.id);
    const position = positions[index] || { x: 50, y: 50 };

    return `
      <button
        type="button"
        class="mountain-checkpoint ${isUnlocked ? 'is-complete' : 'is-pending'}"
        data-achievement-id="${achievement.id}"
        aria-label="Achievement checkpoint ${index + 1}"
        aria-pressed="false"
        style="left:${position.x}%;top:${position.y}%"
      >
        <span class="mountain-checkpoint__dot"></span>
        ${isUnlocked
          ? '<span class="mountain-checkpoint__pulse"></span>'
          : ''}
      </button>
    `;
  }).join('');

  // Select achievement and display its details
  markerLayer.onclick = function(event) {
    const checkpoint = event.target.closest('[data-achievement-id]');
    if (!checkpoint) return;

    const achievement = achievements.find(item =>
      item.id === checkpoint.dataset.achievementId
    );

    if (!achievement) return;

    const isUnlocked = StorageEngine.isAchievementUnlocked(achievement.id);
    const milestone = getAchievementProgress(achievement);

    markerLayer.querySelectorAll('.mountain-checkpoint').forEach(item => {
      item.classList.remove('is-selected');
      item.setAttribute('aria-pressed', 'false');
    });

    checkpoint.classList.add('is-selected');
    checkpoint.setAttribute('aria-pressed', 'true');

    if (detail) {
      detail.innerHTML = `
        <div class="achievement-journey__detail-head">
          <strong>${achievement.title}</strong>
          <span class="${isUnlocked ? 'is-unlocked' : 'is-pending'}">
            ${isUnlocked ? 'Journey milestone reached' : 'Milestone ahead'}
          </span>
        </div>

        <p>${achievement.description}</p>

        <div class="achievement-journey__detail-progress">
          <div class="achievement-journey__track">
            <div style="width:${isUnlocked ? 100 : milestone.percent}%"></div>
          </div>
          <span>
            ${isUnlocked
              ? '100% complete'
              : `${milestone.current} / ${milestone.target}`}
          </span>
        </div>
      `;
    }
  };

  // Update legacy elements without changing existing compatibility
  const title = document.getElementById('achievementTitle');
  const description = document.getElementById('achievementDesc');

  if (title) {
    title.textContent = `${unlockedCount} Achievements Unlocked`;
  }

  if (description) {
    description.textContent = `${total - unlockedCount} milestones remaining.`;
  }
}



/* ============================================================
   STAGE 4: LEARNING ANALYTICS ENGINE
   ============================================================ */

function initAnalyticsPage() {
  const analyticsContainer = document.getElementById('analyticsProgressVal');
  if (!analyticsContainer) return;

  evaluateLearningAchievements();
  renderLearningConstellation();

  const progress = StorageEngine.getProgress();
  const completedLessons = progress.completedLessons || [];
  const quizScores = progress.quizScores || {};

  // 1. Calculate Overall Lesson Progress
  let totalLessons = 0;

  Object.keys(LearningData).forEach(moduleKey => {
    LearningData[moduleKey].chapters.forEach(chapter => {
      totalLessons += chapter.lessons.length;
    });
  });

  const completedCount = completedLessons.length;

  const lessonPercent = totalLessons > 0
    ? Math.round((completedCount / totalLessons) * 100)
    : 0;

  const pctText = document.getElementById('analyticsPctText');
  if (pctText) pctText.textContent = lessonPercent + '%';

  // 2. Calculate Actual Learning Time
  const timeSpentSeconds = StorageEngine.getLearningTime();
  const timeSpentMins = Math.floor(timeSpentSeconds / 60);

  const timeSpentText = timeSpentMins >= 60
    ? `${Math.floor(timeSpentMins / 60)}h ${timeSpentMins % 60}m`
    : `${timeSpentMins}m`;

  // 3. Calculate Module-Wise Progress

  const moduleNames = {
    'ai-literacy': 'AI Literacy',
    'cybersecurity': 'Cybersecurity',
    'digital-privacy': 'Digital Privacy',
    'prompt-engineering': 'Prompt Engineering',
    'information-verification': 'Information Verification'
  };

  // Individual module theme colours
  const moduleColors = {
    'ai-literacy': '#2563EB',
    'cybersecurity': '#3B82F6',
    'digital-privacy': '#14B8A6',
    'prompt-engineering': '#F59E0B',
    'information-verification': '#22C55E'
  };

  let moduleProgressHTML = '';

  Object.entries(LearningData).forEach(([moduleKey, moduleData]) => {
    const moduleLessons = [];

    moduleData.chapters.forEach(chapter => {
      chapter.lessons.forEach(lesson => {
        moduleLessons.push(lesson.id);
      });
    });

    const moduleTotal = moduleLessons.length;

    const moduleCompleted = moduleLessons.filter(id =>
      completedLessons.includes(id)
    ).length;

    const modulePercent = moduleTotal > 0
      ? Math.round((moduleCompleted / moduleTotal) * 100)
      : 0;

    const moduleName = moduleNames[moduleKey] || moduleKey;
    const moduleColor = moduleColors[moduleKey] || 'var(--accent)';

    moduleProgressHTML += `
      <div class="module-progress-item"
           style="--module-color:${moduleColor};">

        <div class="module-progress-item__header">
          <span>${moduleName}</span>
          <strong>${modulePercent}%</strong>
        </div>

        <div class="module-progress-item__track">
          <div
            class="module-progress-item__fill"
            style="width:${modulePercent}%"
          ></div>
        </div>

        <div class="module-progress-item__footer">
          ${moduleCompleted} of ${moduleTotal} lessons completed
        </div>
      </div>
    `;
  });

  const moduleProgressContainer = document.getElementById('moduleProgressList');

  if (moduleProgressContainer) {
    moduleProgressContainer.innerHTML = moduleProgressHTML;
  }

  // 4. Calculate Average Quiz Score
  let totalQuizScore = 0;
  let quizCount = 0;
  let recentHtml = '';

  Object.entries(quizScores).forEach(([quizName, score]) => {
    const numericScore = Number(score);

    if (!Number.isFinite(numericScore)) return;

    totalQuizScore += numericScore;
    quizCount++;

    recentHtml += `
      <li class="flex flex-between flex-center"
          style="padding:var(--s4) var(--s5);border-bottom:1px solid var(--border);">
        <div>
          <div class="font-600">${quizName}</div>
          <div class="text-xs text-muted">Completed recently</div>
        </div>

        <div class="flex flex-center gap-3">
          <div class="progress" style="width:100px;">
            <div class="progress__fill" style="width:${numericScore}%"></div>
          </div>
          <strong style="font-size:13px;">${numericScore}%</strong>
        </div>
      </li>
    `;
  });

  const avgQuizScore = quizCount > 0
    ? Math.round(totalQuizScore / quizCount)
    : 0;

  // 5. Update Analytics Numbers
  document.getElementById('analyticsProgressVal').textContent =
    lessonPercent + '%';

  document.getElementById('analyticsLessonsVal').textContent =
    `${completedCount} / ${totalLessons}`;

  document.getElementById('analyticsTimeVal').textContent =
    timeSpentText;

  const quizScoreEl = document.getElementById('analyticsQuizScore');

  if (quizScoreEl) {
    quizScoreEl.textContent = quizCount > 0
      ? avgQuizScore + '%'
      : '--';
  }

  // 6. Update Recent Quiz Results
  const recentList = document.getElementById('recentResultsList');

  if (recentList) {
    recentList.innerHTML = recentHtml || `
      <li style="padding:var(--s5);text-align:center;color:var(--text-secondary);">
        No quizzes taken yet. Go to Assessment Center!
      </li>
    `;
  }

  // 7. Animate Overall Progress Bar
  const bar = document.getElementById('analyticsProgressBar');

  if (bar) {
    bar.style.width = '0%';

    requestAnimationFrame(() => {
      bar.style.width = lessonPercent + '%';
    });
  }
}


  /* ============================================================
     DYNAMIC SIDEBAR NAVIGATION (Only for Learning Section)
     ============================================================ */
  function initDynamicSidebar() {
    const navContainer = document.querySelector('.sidebar__nav');
    if (!navContainer) return;

    const currentPage = document.body.dataset.page;
    const learningModules = ['ai-literacy', 'cybersecurity', 'digital-privacy', 'prompt-engineering', 'information-verification'];
    const isLearningPage = learningModules.includes(currentPage);
    const isPromptStudioPage = currentPage === 'prompt-studio';
    const isPhishingCheckerPage = currentPage === 'phishing-checker';

    // 1. Base Sidebar HTML
    let html = `
      <div class="sidebar__section-label">Overview</div>
      <a href="${currentPage === 'dashboard' ? 'index.html' : '../index.html'}" class="nav-item ${currentPage === 'dashboard' ? 'active' : ''}" data-page="dashboard"><i data-lucide="layout-dashboard"></i> Dashboard</a>
      
      <div class="sidebar__section-label">Learning</div>
    `;

    // 2. Learning Section
    if (!isLearningPage) {
      // On Dashboard/Other pages: Show "Explore Modules" button
      html += `<a href="#" class="nav-item" id="btnShowModules"><i data-lucide="book-open"></i> Explore Modules</a>`;
    } else {
      // On a Learning page: Show dynamic Chapters & Lessons
      const moduleData = LearningData[currentPage];
      if (moduleData) {
        // Premium Module Header
        html += `
          <div style="padding: 4px 12px 12px; margin-bottom: 8px; border-bottom: 1px solid var(--border);">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px;">
              <span style="font-size: 14px; font-weight: 800; color: var(--text-primary); line-height: 1.3;">
                ${moduleData.title}
              </span>
              <a href="${currentPage === 'dashboard' ? 'index.html' : '../index.html'}" title="Back to Dashboard" style="background: var(--bg-canvas); color: var(--text-secondary); padding: 4px; border-radius: 4px; display: grid; place-items: center; text-decoration: none; transition: all 0.2s;" onmouseover="this.style.color='var(--accent)'" onmouseout="this.style.color='var(--text-secondary)'">
                <i data-lucide="home" style="width: 14px; height: 14px;"></i>
              </a>
            </div>
            <div style="height: 2px; width: 24px; background: var(--accent); border-radius: 2px;"></div>
          </div>
        `;

        moduleData.chapters.forEach((chapter) => {
          // Chapter Style (Distinct)
          html += `
            <div style="font-size: 10.5px; font-weight: 700; color: var(--text-secondary); padding: 14px 12px 6px; text-transform: uppercase; letter-spacing: 0.5px;">
              ${chapter.chapterTitle}
            </div>
          `;
          
          chapter.lessons.forEach((lesson) => {
            const isComplete = StorageEngine.isLessonComplete(lesson.id);
            const icon = isComplete ? '<i data-lucide="check-circle" style="color:var(--accent); width:13px; height:13px; flex-shrink:0;"></i>' : '<i data-lucide="circle" style="color:var(--border); width:13px; height:13px; flex-shrink:0;"></i>';
            const lessonIndex = currentModuleLessons.findIndex(l => l.id === lesson.id);
            
            // Lesson Style (Subdued)
            html += `
              <a href="#" class="nav-item lesson-nav-link" data-index="${lessonIndex}" style="padding: 6px 12px 6px 16px; font-size: 12px; margin-bottom: 2px; align-items: flex-start; gap: 8px; color: var(--text-secondary); border-left: 2px solid transparent;">
                <div style="margin-top: 2px; opacity: 0.8;">${icon}</div>
                <div style="line-height: 1.4; font-weight: 400;">${lesson.title}</div>
              </a>
            `;
          });
        });
      }
    }

    // 3. Bottom Sections
    const isAssessmentPage = currentPage === 'assessment';
    const isAnalyticsPage = currentPage === 'analytics';
    const isResourcesPage = currentPage === 'resources';
    const isAboutPage = currentPage === 'about';
    const isBrainGamesPage = currentPage === 'brain-games';
    const isInsidePagesFolder = window.location.pathname.includes('/pages/');
    const basePath = isInsidePagesFolder ? '' : 'pages/';
    
    html += `
      <div class="sidebar__section-label">Progress</div>
      <a href="${basePath}assessment.html" class="nav-item ${isAssessmentPage ? 'active' : ''}" data-page="assessment"><i data-lucide="clipboard-check"></i> Assessment Center</a>
      <a href="${basePath}analytics.html" class="nav-item ${isAnalyticsPage ? 'active' : ''}" data-page="analytics"><i data-lucide="bar-chart-3"></i> Learning Analytics</a>
      
      <div class="sidebar__section-label">Tools</div>
      <a href="${basePath}prompt-studio.html" class="nav-item ${isPromptStudioPage ? 'active' : ''}" data-page="prompt-studio"><i data-lucide="sparkles"></i> Prompt Studio</a>
      <a href="${basePath}phishing-checker.html" class="nav-item ${isPhishingCheckerPage ? 'active' : ''}" data-page="phishing-checker"><i data-lucide="shield-alert"></i> Phishing Checker</a>

      <div class="sidebar__section-label">More</div>
      <a href="${basePath}brain-games.html" class="nav-item ${isBrainGamesPage ? 'active' : ''}" data-page="brain-games"><i data-lucide="gamepad-2"></i> Brain Games</a>
      <a href="${basePath}resources.html" class="nav-item ${isResourcesPage ? 'active' : ''}" data-page="resources"><i data-lucide="book-open"></i> Resources</a>
      <a href="${basePath}about.html" class="nav-item ${isAboutPage ? 'active' : ''}" data-page="about"><i data-lucide="info"></i> About Project</a>
    `;

    navContainer.innerHTML = html;
    if (window.lucide) lucide.createIcons();

    // 4. Event Listeners
    if (!isLearningPage) {
      const btnShowModules = document.getElementById('btnShowModules');
      if (btnShowModules) {
        btnShowModules.addEventListener('click', (e) => {
          e.preventDefault();
          // Redirect to Dashboard (where modules will be displayed)
          const dest = currentPage === 'dashboard' ? 'index.html' : '../index.html';
          window.location.href = dest + '#modules-section'; 
        });
      }
    } else {
      // Lesson click logic for sidebar
      document.querySelectorAll('.lesson-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const index = parseInt(e.currentTarget.getAttribute('data-index'));
          if (!isNaN(index) && typeof currentModuleLessons !== 'undefined') {
            currentLessonIndex = index;
            const container = document.getElementById('lessonContainer');
            if (container) {
              renderSingleLesson(container);
              window.scrollTo({ top: 0, behavior: 'smooth' });
              
              // Mobile close
              if (window.innerWidth <= 768) {
                const sidebar = document.querySelector('.sidebar');
                const backdrop = document.querySelector('.sidebar-backdrop');
                if (sidebar) sidebar.classList.remove('open');
                if (backdrop) backdrop.classList.remove('show');
                document.body.style.overflow = '';
              }
            }
          }
        });
      });
    }
  }

  // Function to render the list of 5 modules
  function renderModuleList(navContainer) {
    navContainer.innerHTML = `
      <div class="sidebar__section-label" style="display:flex; justify-content:space-between; align-items:center;">
        Select a Module
        <a href="#" id="btnBackToMain" style="color:var(--text-secondary);"><i data-lucide="x" style="width:14px;height:14px;"></i></a>
      </div>
      <a href="pages/ai-literacy.html" class="nav-item"><i data-lucide="brain"></i> AI Literacy</a>
      <a href="pages/cybersecurity.html" class="nav-item"><i data-lucide="shield"></i> Cybersecurity</a>
      <a href="pages/digital-privacy.html" class="nav-item"><i data-lucide="lock"></i> Digital Privacy</a>
      <a href="pages/prompt-engineering.html" class="nav-item"><i data-lucide="terminal"></i> Prompt Engineering</a>
      <a href="pages/information-verification.html" class="nav-item"><i data-lucide="search-check"></i> Information Verification</a>
      <a href="pages/prompt-studio.html" class="nav-item"><i data-lucide="sparkles"></i> Prompt Studio</a>
      <a href="pages/brain-games.html" class="nav-item"><i data-lucide="gamepad-2"></i> Brain Games</a>
    `;
    if (window.lucide) lucide.createIcons();
    
    document.getElementById('btnBackToMain').addEventListener('click', (e) => {
      e.preventDefault();
      initDynamicSidebar();
    });
  }

  // Function to render Chapters and Lessons in the sidebar
  function renderChapterList(navContainer, moduleKey) {
    const moduleData = LearningData[moduleKey];
    if (!moduleData) return;

    let html = `
      <div class="sidebar__section-label" style="display:flex; justify-content:space-between; align-items:center;">
        <a href="#" id="btnBackToModules" style="color:var(--text-secondary); display:flex; align-items:center; gap:4px;">
          <i data-lucide="arrow-left" style="width:14px;height:14px;"></i> Modules
        </a>
      </div>
      <div style="font-size: 14px; font-weight: 700; padding: 0 12px 12px; color: var(--text-primary);">
        ${moduleData.title}
      </div>
    `;

    // Loop through chapters and lessons
    moduleData.chapters.forEach((chapter, chIndex) => {
      html += `<div style="font-size: 11px; font-weight: 600; color: var(--text-secondary); padding: 12px 12px 4px; text-transform: uppercase;">${chapter.chapterTitle}</div>`;
      
      chapter.lessons.forEach((lesson, lsIndex) => {
        // Check if completed
        const isComplete = StorageEngine.isLessonComplete(lesson.id);
        const icon = isComplete ? '<i data-lucide="check-circle" style="color:var(--accent); width:14px; height:14px;"></i>' : '<i data-lucide="circle" style="color:var(--border); width:14px; height:14px;"></i>';
        
        html += `
          <a href="#" class="nav-item lesson-nav-link" data-index="${currentModuleLessons.findIndex(l => l.id === lesson.id)}" style="padding-left: 12px; font-size: 12.5px; margin-bottom: 2px;">
            ${icon} ${lesson.title}
          </a>
        `;
      });
    });

    navContainer.innerHTML = html;
    if (window.lucide) lucide.createIcons();

    // Back button logic
    document.getElementById('btnBackToModules').addEventListener('click', (e) => {
      e.preventDefault();
      renderModuleList(navContainer);
    });

    // Lesson click logic
    document.querySelectorAll('.lesson-nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const index = parseInt(e.currentTarget.getAttribute('data-index'));
        if (!isNaN(index) && typeof currentModuleLessons !== 'undefined') {
          currentLessonIndex = index;
          const container = document.getElementById('lessonContainer');
          if (container) {
            renderSingleLesson(container);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // NAYA: Mobile view mein sidebar band karein
            if (window.innerWidth <= 768) {
              const sidebar = document.querySelector('.sidebar');
              const backdrop = document.querySelector('.sidebar-backdrop');
              if (sidebar) sidebar.classList.remove('open');
              if (backdrop) backdrop.classList.remove('show');
              document.body.style.overflow = '';
            }
          }
        }
      });
    });
  }


  /* ============================================================
    AI INSIGHTS ENGINE
    ============================================================ */

  function initAIInsights() {
    const insightText = document.getElementById('aiInsightText');
    if (!insightText) return;

    const progress = StorageEngine.getProgress();

    const completedCount = Array.isArray(progress.completedLessons)
      ? progress.completedLessons.length
      : 0;

    const quizScores = progress.quizScores || {};
    const quizCount = Object.keys(quizScores).length;

    let insight = "";
    let detailTitle = "";
    let detailDescription = "";

    // 1. No lessons completed
    if (completedCount === 0) {
      insight = "Welcome to SafeNet! Start with the AI Literacy Center to build a strong foundation in artificial intelligence.";

      detailTitle = "Your first learning step";
      detailDescription = "Begin with the AI Literacy module. Understand what AI is, how it works, and how tokens influence AI-generated responses.";
    }

    // 2. Strong learning progress
    else if (completedCount >= 5) {
      insight = "Excellent progress! You've completed multiple lessons. Keep your momentum going with consistent daily learning.";

      detailTitle = "Build on your progress";
      detailDescription = "You've completed " + completedCount + " lessons. Try exploring another learning module and revisit your previous lessons to strengthen your understanding.";
    }

    // 3. Lessons completed but no quizzes
    else if (quizCount === 0) {
      insight = "You've started learning! Now test your understanding by attempting a chapter-wise quiz in the Assessment Center.";

      detailTitle = "Time to test yourself";
      detailDescription = "You've completed " + completedCount + " lessons but haven't attempted a quiz yet. Take an assessment to identify what you've understood and what needs revision.";
    }

    // 4. Learning and quiz activity
    else if (completedCount >= 2 && quizCount >= 1) {
      insight = "Great work! You're learning and testing your knowledge. Explore Prompt Engineering next to improve your AI skills.";

      detailTitle = "Your recommended next step";
      detailDescription = "You've completed " + completedCount + " lessons and attempted " + quizCount + " quizzes. Explore Prompt Engineering and practise creating clearer, more effective AI prompts.";
    }

    // 5. General progress
    else {
      insight = "You're making progress! Stay consistent and explore your Learning Analytics to identify your next learning goal.";

      detailTitle = "Keep moving forward";
      detailDescription = "You've completed " + completedCount + " lessons and attempted " + quizCount + " quizzes. Continue with your current module and use your analytics to track your improvement.";
    }

    // Update compact insight preview
    insightText.textContent = insight;

    insightText.style.opacity = '0';

    requestAnimationFrame(() => {
      insightText.style.transition = 'opacity 500ms ease';
      insightText.style.opacity = '1';
    });

    // Update expanded insight content
    const detailHeading = document.querySelector(
      '.ai-insight-card__detail-content h4'
    );

    const detailParagraph = document.querySelector(
      '.ai-insight-card__detail-content p'
    );

    if (detailHeading) {
      detailHeading.textContent = detailTitle;
    }

    if (detailParagraph) {
      detailParagraph.textContent = detailDescription;
    }
  }


/* ============================================================
     MY KNOWLEDGE GALAXY ENGINE
     ============================================================ */
  function initKnowledgeGalaxy() {
    if (document.body.dataset.page !== 'dashboard') return;

    const container = document.getElementById('galaxyNodes');
    const overallProgressEl = document.getElementById('galaxyOverallProgress');
    const overallPercentEl = document.getElementById('galaxyOverallPercent');
    if (!container || !overallProgressEl) return;

    const moduleConfig = {
      'ai-literacy': { label: 'AI', x: 150, y: 100, color: '#2563EB' },
      'cybersecurity': { label: 'CS', x: 650, y: 100, color: '#3988F5' },
      'digital-privacy': { label: 'DP', x: 200, y: 350, color: '#20BFA9' },
      'prompt-engineering': { label: 'PE', x: 600, y: 350, color: '#0F766E' },
      'information-verification': { label: 'IV', x: 400, y: 60, color: '#E6A34C' }
    };

    let totalLessonsOverall = 0;
    let completedLessonsOverall = 0;
    let svgHTML = '';

    Object.keys(LearningData).forEach(moduleKey => {
      const module = LearningData[moduleKey];
      const config = moduleConfig[moduleKey];
      if (!config) return;

      let totalLessons = 0;
      let completedLessons = 0;
      module.chapters.forEach(chapter => {
        chapter.lessons.forEach(lesson => {
          totalLessons++;
          totalLessonsOverall++;
          if (StorageEngine.isLessonComplete(lesson.id)) {
            completedLessons++;
            completedLessonsOverall++;
          }
        });
      });

      const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);
      const radius = 32; 
      const circumference = 2 * Math.PI * radius;
      const strokeDashoffset = circumference - (percent / 100) * circumference;

      svgHTML += `
        <a href="pages/${moduleKey}.html" style="text-decoration: none;">
          <g class="galaxy-node orbit-node ${percent === 100 ? 'completed' : ''}" id="planet-${moduleKey.split('-')[0]}" style="--planet-glow: ${config.color};">
            <circle cx="${config.x}" cy="${config.y}" r="${radius}" fill="#FFFFFF" stroke="${config.color}" stroke-width="3" opacity="1" class="bg" />
            <circle cx="${config.x}" cy="${config.y}" r="${radius}" fill="none" stroke="${config.color}" stroke-width="5"
                    stroke-dasharray="${circumference}" stroke-dashoffset="${strokeDashoffset}" stroke-linecap="round"
                    transform="rotate(-90 ${config.x} ${config.y})" style="transition: stroke-dashoffset 1s ease;" />
            <text x="${config.x}" y="${config.y + 5}" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="16" fill="#15324B">${config.label}</text>
            <text x="${config.x}" y="${config.y + radius + 22}" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="600" fill="#334B62">${module.title}</text>
            <text x="${config.x}" y="${config.y + radius + 42}" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="${config.color}">${percent}%</text>
          </g>
        </a>`;
    });

    container.innerHTML = svgHTML;
    const overallPercent = totalLessonsOverall === 0 ? 0 : Math.round((completedLessonsOverall / totalLessonsOverall) * 100);
    overallProgressEl.textContent = `${overallPercent}% Explored`;
    if (overallPercentEl) overallPercentEl.textContent = `${overallPercent}%`;
  }

      // --- INTERACTIVE STARFIELD (Only Dots Move) ---
    const galaxyContainer = document.getElementById('galaxyContainer');
    const galaxyStars = document.getElementById('galaxyStars');

    if (galaxyContainer && galaxyStars) {
      galaxyContainer.addEventListener('mousemove', (e) => {
        const rect = galaxyContainer.getBoundingClientRect();

        // Cursor ki position (Center se)
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Dots ko move karein (Parallax Effect)
        // -30 ka matlab hai cursor ke opposite direction me move hoga
        // Agar aapko speed slow karni hai toh -30 ki jagah -50 ya -60 kar dein
        const moveX = (x / -30); 
        const moveY = (y / -30);

        galaxyStars.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });

      // Jab mouse bahar jaye, toh dots wapas apni jagah par aayein
      galaxyContainer.addEventListener('mouseleave', () => {
        galaxyStars.style.transform = `translate(0px, 0px)`;
      });
    }

  /* ============================================================
     INTERACTIVE CANVAS STARFIELD (Subtle Cursor Repel)
     ============================================================ */
  function initInteractiveStars() {
    const canvas = document.getElementById('galaxyCanvas');
    const container = document.getElementById('galaxyContainer');
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let stars = [];
    let mouse = { x: -1000, y: -1000 };
    let frameId = null;
    let idleTimeout;
    let isInViewport = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function createStars() {
      stars = [];
      const spacing = 30; // Distance between dots
      for (let x = 0; x < canvas.width; x += spacing) {
        for (let y = 0; y < canvas.height; y += spacing) {
          stars.push({
            x: x,
            y: y,
            baseX: x,
            baseY: y,
            size: Math.random() * 0.8 + 0.4, // Chhota size
            density: Math.random() * 10 + 5
          });
        }
      }
    }

    function drawStars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';

      for (const star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function cancelAnimation() {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    }

    function scheduleAnimation() {
      if (frameId !== null || reducedMotion.matches || document.hidden || !isInViewport) return;
      frameId = requestAnimationFrame(animate);
    }

    function animate() {
      frameId = null;
      if (reducedMotion.matches || document.hidden || !isInViewport) return;

      let isMoving = false;
      for (const star of stars) {
        const dx = mouse.x - star.x;
        const dy = mouse.y - star.y;
        const distance = Math.hypot(dx, dy);
        const maxDistance = 60;

        if (distance > 0 && distance < maxDistance) {
          const force = (maxDistance - distance) / maxDistance / 4;
          star.x -= (dx / distance) * force * star.density;
          star.y -= (dy / distance) * force * star.density;
          isMoving = true;
        } else {
          const offsetX = star.baseX - star.x;
          const offsetY = star.baseY - star.y;

          if (Math.abs(offsetX) > 0.05) {
            star.x += offsetX / 15;
            isMoving = true;
          } else {
            star.x = star.baseX;
          }

          if (Math.abs(offsetY) > 0.05) {
            star.y += offsetY / 15;
            isMoving = true;
          } else {
            star.y = star.baseY;
          }
        }
      }

      drawStars();
      if (isMoving) scheduleAnimation();
    }

    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      window.clearTimeout(idleTimeout);
      idleTimeout = window.setTimeout(() => {
        mouse.x = -1000;
        mouse.y = -1000;
        scheduleAnimation();
      }, 120);
      scheduleAnimation();
    });

    container.addEventListener('mouseleave', () => {
      window.clearTimeout(idleTimeout);
      mouse.x = -1000;
      mouse.y = -1000;
      scheduleAnimation();
    });

    function resizeCanvas() {
      window.clearTimeout(idleTimeout);
      canvas.width = container.offsetWidth;
      canvas.height = container.offsetHeight;
      createStars();
      mouse.x = -1000;
      mouse.y = -1000;
      cancelAnimation();
      drawStars();
    }

    function handleMotionPreferenceChange(event) {
      if (!event.matches) return;

      window.clearTimeout(idleTimeout);
      cancelAnimation();
      mouse.x = -1000;
      mouse.y = -1000;
      for (const star of stars) {
        star.x = star.baseX;
        star.y = star.baseY;
      }
      drawStars();
    }

    if (typeof reducedMotion.addEventListener === 'function') {
      reducedMotion.addEventListener('change', handleMotionPreferenceChange);
    } else if (typeof reducedMotion.addListener === 'function') {
      reducedMotion.addListener(handleMotionPreferenceChange);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        window.clearTimeout(idleTimeout);
        cancelAnimation();
        mouse.x = -1000;
        mouse.y = -1000;
      } else {
        drawStars();
        scheduleAnimation();
      }
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        isInViewport = entry.isIntersecting;
        if (!isInViewport) {
          window.clearTimeout(idleTimeout);
          cancelAnimation();
          mouse.x = -1000;
          mouse.y = -1000;
        } else {
          drawStars();
          scheduleAnimation();
        }
      });
      observer.observe(container);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

/* ============================================================
   DASHBOARD HERO — RELOAD & SCROLL REVEAL
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const heroArt = document.querySelector(".hero__art");

  if (!heroArt) return;

  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        heroArt.classList.remove("is-animated");

        // Restart animation on every entry
        void heroArt.offsetWidth;

        heroArt.classList.add("is-animated");
      } else {
        heroArt.classList.remove("is-animated");
      }
    });
  }, {
    threshold: 0.25
  });

  heroObserver.observe(heroArt);
});

/* ============================================================
   PROMPT ENGINEERING — HERO REVEAL ON SCROLL
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const promptArt = document.querySelector(".prompt-hero-art");

  if (!promptArt) return;

  const promptObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        promptArt.classList.remove("is-animated");

        // Restart animation on every viewport entry
        void promptArt.offsetWidth;

        promptArt.classList.add("is-animated");
      } else {
        promptArt.classList.remove("is-animated");
      }
    });
  }, {
    threshold: 0.25
  });

  promptObserver.observe(promptArt);
});

  document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initProfile();
    initActiveNav(); 
    initSidebar(); 
    initTabs();
    renderLearningModule(); 
    initDashboardStats(); 
    initLearningActivity();
    initContinueLearning();
    initAIInsights(); 
    initAssessmentCenter(); 
    initPromptBuilder(); 
    initPhishingChecker();
    initChecklists();
    initAITutor();  
    initAnalyticsPage();
    initKnowledgeGalaxy();
    initInteractiveStars();
    initDynamicSidebar(); 
    
    setTimeout(() => {
      initAnimations();
    }, 100);
  });
})();

/* ============================================================
   LEARNING ACTIVITY CHART
   ============================================================ */

function initLearningActivity() {
  const chart = document.querySelector('.bar-chart');
  if (!chart) return;

  const tabs = document.querySelectorAll(
    '.chart-card [data-tabs] .tab'
  );

  const totalLabel = document.querySelector(
    '.chart-card .font-600'
  );

  const subtitle = document.querySelector(
    '.chart-card__sub'
  );

  let currentView = 'week';

  function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    return hours > 0
      ? `${hours}h ${minutes}m`
      : `${minutes}m`;
  }

  function getActivityData() {
    const activity = StorageEngine.getProgress().dailyLearningActivity || {};
    const today = new Date();
    const data = [];

    if (currentView === 'week') {
      const day = today.getDay();
      const mondayOffset = day === 0 ? -6 : 1 - day;

      const monday = new Date(today);
      monday.setDate(today.getDate() + mondayOffset);

      for (let i = 0; i < 7; i++) {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);

        const key = date.toLocaleDateString('en-CA');

        data.push({
          label: date.toLocaleDateString('en-US', {
            weekday: 'short'
          }),
          seconds: Number(activity[key]) || 0
        });
      }
    } else {
      const year = today.getFullYear();
      const month = today.getMonth();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(year, month, i);
        const key = date.toLocaleDateString('en-CA');

        data.push({
          label: i,
          seconds: Number(activity[key]) || 0
        });
      }
    }

    return data;
  }

  function renderChart() {
    const data = getActivityData();
    const maxSeconds = Math.max(...data.map(item => item.seconds), 60);

    chart.innerHTML = '';

    data.forEach(item => {
      const column = document.createElement('div');
      column.className = 'bar-chart__col';

      const bar = document.createElement('div');
      bar.className = 'bar-chart__bar';

      const height = item.seconds > 0
        ? Math.max((item.seconds / maxSeconds) * 100, 5)
        : 0;

      bar.style.height = `${height}%`;
      bar.title = `${item.label}: ${formatTime(item.seconds)}`;

      const label = document.createElement('span');
      label.className = 'bar-chart__label';
      label.textContent = item.label;

      column.append(bar, label);
      chart.appendChild(column);
    });

    const totalSeconds = data.reduce(
      (sum, item) => sum + item.seconds, 0
    );

    if (totalLabel) {
      totalLabel.textContent = formatTime(totalSeconds);
    }

    if (subtitle) {
      subtitle.textContent = currentView === 'week'
        ? 'Minutes studied per day · this week'
        : 'Minutes studied per day · this month';
    }

    chart.setAttribute(
      'aria-label',
      `${currentView} learning activity chart`
    );
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      currentView = index === 0 ? 'week' : 'month';

      tabs.forEach(item =>
        item.classList.remove('tab--active')
      );

      tab.classList.add('tab--active');
      renderChart();
    });
  });

  renderChart();
}

/* =========================================
   AI INSIGHT — CLICK TO EXPAND
========================================= */

(function initAIInsightCard() {
  const card = document.getElementById("aiInsightCard");

  if (!card || card.dataset.initialized === "true") return;

  card.dataset.initialized = "true";

  const actionText = document.getElementById("aiInsightActionText");

  function toggleInsight() {
    const isExpanded = card.classList.toggle("is-expanded");

    card.setAttribute("aria-expanded", String(isExpanded));

    if (actionText) {
      actionText.textContent = isExpanded
        ? "Close insight"
        : "Explore insight";
    }
  }

  card.addEventListener("click", toggleInsight);

  card.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleInsight();
    }
  });
})();