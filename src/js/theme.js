(function() {
  var html = document.documentElement;
  var STORAGE_KEY_THEME = 'carhive-theme';

  function initTheme() {
    var saved = localStorage.getItem(STORAGE_KEY_THEME);
    if (saved) {
      html.setAttribute('data-theme', saved);
    } else {
      html.setAttribute('data-theme', 'light');
    }
    updateThemeIcon();
  }

  function toggleTheme() {
    var current = html.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEY_THEME, next);
    updateThemeIcon();
  }

  function updateThemeIcon() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    var isDark = html.getAttribute('data-theme') === 'dark';
    btn.innerHTML = isDark
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  document.addEventListener('click', function(e) {
    var themeBtn = e.target.closest('#themeToggle, .theme-toggle, [aria-label*="theme" i]');
    if (themeBtn) {
      e.preventDefault();
      toggleTheme();
    }
  });

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e) {
    if (!localStorage.getItem(STORAGE_KEY_THEME)) {
      html.setAttribute('data-theme', e.matches ? 'dark' : 'light');
      updateThemeIcon();
    }
  });

  window.CarHive = window.CarHive || {};
  window.CarHive.initTheme = initTheme;
  window.CarHive.toggleTheme = toggleTheme;
  window.CarHive.updateThemeIcon = updateThemeIcon;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
  } else {
    initTheme();
  }
})();