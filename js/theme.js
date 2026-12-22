// Light or dark. Runs in <head>, before the page is drawn, so it never flashes the wrong one.
// Follows the device until the switch is used; after that, the choice is kept.
(() => {
  const root = document.documentElement;
  const device = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
  const apply = () => {
    const dark = (root.dataset.theme || saved() || (device.matches ? 'dark' : 'light')) === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#14222a' : '#ffffff';
    document.getElementById('theme')?.setAttribute('aria-checked', dark);
  };
  const set = (theme) => { root.dataset.theme = theme; apply(); };

  apply();
  device.addEventListener('change', (e) => { if (!saved()) set(e.matches ? 'dark' : 'light'); });
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('theme').addEventListener('click', () => {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', theme); } catch { /* private window: works, just isn't kept */ }
      set(theme);
    });
  });
})();
