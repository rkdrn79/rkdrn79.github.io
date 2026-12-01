// Selected / All toggle for publications, and "Show all" for collapsible lists.
document.querySelectorAll('.seg').forEach(seg => {
  const list = seg.closest('.section').querySelector('.pubs');
  seg.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    seg.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    list.dataset.mode = b.dataset.show;
  }));
});
document.querySelectorAll('.more').forEach(btn => {
  const list = document.querySelector(btn.dataset.target);
  const label = btn.textContent;
  btn.addEventListener('click', () => {
    const open = list.classList.toggle('open');
    btn.textContent = open ? 'Show less' : label;
  });
});
// Sidebar: highlight the section currently in view.
(() => {
  const links = [...document.querySelectorAll('.side-toc a')];
  const secs = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const update = () => {
    const mark = window.innerHeight * 0.3;
    let cur = secs[0];
    secs.forEach(s => { if (s.getBoundingClientRect().top <= mark) cur = s; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) cur = secs[secs.length - 1];
    if (window.scrollY < 80) cur = secs[0];
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur.id));
  };
  addEventListener('scroll', update, { passive: true });
  update();
})();
// Pause thumbnail videos that are off-screen.
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()));
  document.querySelectorAll('.pub-media video').forEach(v => io.observe(v));
}

// Light / dark toggle (remembers the choice).
(() => {
  const btn = document.querySelector('.theme-btn');
  if (!btn) return;
  const root = document.documentElement, label = btn.querySelector('.theme-label');
  const meta = document.querySelector('meta[name="theme-color"]');
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    label.textContent = dark ? 'Light' : 'Dark';
    btn.setAttribute('aria-pressed', dark);
    if (meta) meta.content = dark ? '#000000' : '#ffffff';
  };
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', root.dataset.theme);
    sync();
  });
  sync();
})();
