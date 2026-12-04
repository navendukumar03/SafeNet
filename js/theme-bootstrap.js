try {
  const savedTheme = localStorage.getItem('safenet-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch (error) {
  console.warn('SafeNet could not load the saved color theme.', error);
}

try {
  if (localStorage.getItem('safenet-sidebar-collapsed') === 'true') {
    document.documentElement.classList.add('sidebar-collapsed');
  }
} catch (error) {
  console.warn('SafeNet could not load the saved sidebar preference.', error);
}
