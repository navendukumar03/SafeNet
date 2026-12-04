
/* ============================================================
   Digital Safety Hub - Storage Engine
   Handles safe LocalStorage read/write for user progress
   + Learning Time Tracking
   + Achievement Tracking
   ============================================================ */

const StorageEngine = (function () {
  'use strict';

  const STORAGE_KEY = 'ds_hub_user_progress';

  const defaultState = {
    completedLessons: [],
    quizScores: {},
    checklists: [],
    lastActive: null,

    // NEW: Learning Analytics
    learningTimeSeconds: 0,
    moduleLearningTime: {},
    dailyLearningActivity: {},

    // NEW: Achievement System
    unlockedAchievements: []
  };

  /* ---------- LOAD DATA ---------- */

function load() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);

    if (!rawData) {
      return {
        ...defaultState,
        completedLessons: [],
        quizScores: {},
        checklists: [],
        moduleLearningTime: {},
        dailyLearningActivity: {},
        unlockedAchievements: []
      };
    }

    const parsed = JSON.parse(rawData);

    return {
      ...defaultState,
      ...parsed,

      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons : [],

      quizScores:
        typeof parsed.quizScores === 'object' && parsed.quizScores !== null
          ? parsed.quizScores : {},

      checklists: Array.isArray(parsed.checklists)
        ? parsed.checklists : [],

      learningTimeSeconds:
        Number(parsed.learningTimeSeconds) || 0,

      moduleLearningTime:
        typeof parsed.moduleLearningTime === 'object' &&
        parsed.moduleLearningTime !== null
          ? parsed.moduleLearningTime : {},

      dailyLearningActivity:
        typeof parsed.dailyLearningActivity === 'object' &&
        parsed.dailyLearningActivity !== null &&
        !Array.isArray(parsed.dailyLearningActivity)
          ? parsed.dailyLearningActivity : {},

      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements : [],

      lastActive: parsed.lastActive || null
    };

  } catch (error) {
    console.warn("LocalStorage corrupted. Resetting to default.", error);

    return {
      ...defaultState,
      completedLessons: [],
      quizScores: {},
      checklists: [],
      moduleLearningTime: {},
      dailyLearningActivity: {},
      unlockedAchievements: []
    };
  }
}
  /* ---------- SAVE DATA ---------- */

  function save(state) {
    try {
      state.lastActive = new Date().toISOString();

      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

      return true;

    } catch (error) {
      console.error("Failed to save progress to LocalStorage.", error);
      return false;
    }
  }

  /* ---------- LEARNING TIME TRACKING ---------- */

  const learningModules = [
    'ai-literacy',
    'cybersecurity',
    'digital-privacy',
    'prompt-engineering',
    'information-verification'
  ];

  const currentPage = document.body.dataset.page;

  const isLearningPage = learningModules.includes(currentPage);

  let sessionStart = null;

  function startLearningTimer() {
    if (!isLearningPage || document.hidden) return;

    if (sessionStart === null) {
      sessionStart = Date.now();
    }
  }

  function saveLearningTime() {
    if (!isLearningPage || sessionStart === null) return;

    const now = Date.now();
    const elapsed = Math.floor((now - sessionStart) / 1000);

    if (elapsed <= 0) return;

    const state = load();

    // Total learning time
    state.learningTimeSeconds += elapsed;

    // Module-wise learning time
    state.moduleLearningTime[currentPage] =
      (Number(state.moduleLearningTime[currentPage]) || 0) + elapsed;

    // Daily learning activity
    const today = new Date().toLocaleDateString('en-CA');

    state.dailyLearningActivity[today] =
      (Number(state.dailyLearningActivity[today]) || 0) + elapsed;

    save(state);

    sessionStart = now;
  }

  // Start tracking when the learning page is active.
  startLearningTimer();

  // Save progress periodically.
  setInterval(function () {
    if (!document.hidden) {
      saveLearningTime();
    }
  }, 15000);

  // Pause tracking when the user switches tabs.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      saveLearningTime();
      sessionStart = null;
    } else {
      startLearningTimer();
    }
  });

  // Save time when the page is closed or navigated away from.
  window.addEventListener('pagehide', function () {
    saveLearningTime();
    sessionStart = null;
  });

  /* ---------- PUBLIC STORAGE API ---------- */

  return {

    getProgress: function () {
      return load();
    },

    /* ---------- LESSONS ---------- */

    markLessonComplete: function (lessonId) {
      const state = load();

      if (!state.completedLessons.includes(lessonId)) {
        state.completedLessons.push(lessonId);
        save(state);
        return true;
      }

      return false;
    },

    isLessonComplete: function (lessonId) {
      return load().completedLessons.includes(lessonId);
    },

    getCompletedCount: function () {
      return load().completedLessons.length;
    },

    /* ---------- QUIZZES ---------- */

    saveQuizScore: function (quizId, score) {
      const state = load();

      state.quizScores[quizId] = score;

      save(state);
    },

    /* ---------- CHECKLISTS ---------- */

    toggleChecklist: function (itemId) {
      const state = load();

      if (state.checklists.includes(itemId)) {
        state.checklists = state.checklists.filter(
          id => id !== itemId
        );
      } else {
        state.checklists.push(itemId);
      }

      save(state);
    },

    isChecked: function (itemId) {
      return load().checklists.includes(itemId);
    },

    /* ---------- LEARNING TIME ---------- */

    getLearningTime: function () {
      return load().learningTimeSeconds;
    },

    getModuleLearningTime: function (moduleId) {
      const state = load();

      return Number(state.moduleLearningTime[moduleId]) || 0;
    },

    getAllModuleLearningTime: function () {
      return load().moduleLearningTime;
    },

    /* ---------- ACHIEVEMENTS ---------- */

    unlockAchievement: function (achievementId) {
      const state = load();

      if (!state.unlockedAchievements.includes(achievementId)) {
        state.unlockedAchievements.push(achievementId);
        save(state);
        return true;
      }

      return false;
    },

    isAchievementUnlocked: function (achievementId) {
      return load().unlockedAchievements.includes(achievementId);
    },

    getUnlockedAchievements: function () {
      return load().unlockedAchievements;
    }

  };

})();
