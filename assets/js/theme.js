// Light / dark / system theme handling (behaviour follows the al-folio theme).
// Loaded in <head> so the right theme is applied before the page paints.
(function () {
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function getSetting() {
    try {
      var stored = localStorage.getItem('theme');
      if (stored === 'light' || stored === 'dark' || stored === 'system') return stored;
    } catch (e) {}
    return 'system';
  }

  function applyTheme() {
    var setting = getSetting();
    var theme = setting === 'system' ? (media.matches ? 'dark' : 'light') : setting;
    root.setAttribute('data-theme-setting', setting);
    root.setAttribute('data-theme', theme);
  }

  window.toggleThemeSetting = function () {
    var next = { system: 'light', light: 'dark', dark: 'system' }[getSetting()];
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}
    root.classList.add('transition');
    window.setTimeout(function () {
      root.classList.remove('transition');
    }, 500);
    applyTheme();
  };

  if (media.addEventListener) media.addEventListener('change', applyTheme);
  applyTheme();
})();
