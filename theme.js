(function (g) {
  'use strict';
  const key = 'viveksd-theme';
  const allowed = ['light', 'dark', 'system'];
  const media = g.matchMedia('(prefers-color-scheme: dark)');
  let choice = 'system';
  try { const saved = g.localStorage.getItem(key); if (allowed.includes(saved)) choice = saved; } catch (_) {}
  function apply() {
    const resolved = choice === 'system' ? (media.matches ? 'dark' : 'light') : choice;
    g.document.documentElement.dataset.theme = resolved;
    const meta = g.document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#111110' : '#f8f8f5');
    g.dispatchEvent(new Event('portfolio-theme-change'));
  }
  g.portfolioTheme = {
    getChoice: () => choice,
    setChoice: value => {
      if (!allowed.includes(value)) return;
      choice = value;
      try { g.localStorage.setItem(key, value); } catch (_) {}
      apply();
    }
  };
  media.addEventListener('change', () => { if (choice === 'system') apply(); });
  g.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      choice = allowed.includes(event.newValue) ? event.newValue : 'system';
      apply();
    }
  });
  apply();
})(window);
