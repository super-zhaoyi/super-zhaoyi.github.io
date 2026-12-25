// Set the palette before the first paint, even when storage is unavailable.
const homepageTheme = (() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'homepage-theme';
  let choice = root.dataset.theme;
  for (const store of ['localStorage', 'sessionStorage']) {
    if (choice) break;
    try {
      const saved = window[store].getItem(key);
      if (saved === 'light' || saved === 'dark') choice = saved;
    } catch {}
  }

  function apply() {
    root.dataset.theme = choice || (system.matches ? 'dark' : 'light');
    const button = document.getElementById('theme');
    if (!button) return;
    button.title = root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    button.setAttribute('aria-label', button.title);
  }
  function select(value) {
    choice = value;
    apply();
    for (const store of ['localStorage', 'sessionStorage']) {
      try { window[store].setItem(key, value); break; } catch {}
    }
  }
  apply();
  if (system.addEventListener) system.addEventListener('change', apply);
  else if (system.addListener) system.addListener(apply);
  return {apply, select, get choice() { return choice; }};
})();
