(() => {
  const h = document.querySelector('.site-header'), hero = document.querySelector('.hero');
  if (hero) { const f = () => h.classList.toggle('augsa', scrollY < 24); addEventListener('scroll', f, { passive: true }); f(); }
  const s = document.querySelector('.salidz-bilde');
  if (s) { const r = s.querySelector('input'); const f = () => s.style.setProperty('--x', r.value + '%'); r.addEventListener('input', f); f(); }
  const ak = document.querySelector('.akts');
  if (ak) {
    const r = [...ak.querySelectorAll('li')], st = ak.querySelector('[role=status]');
    const ko = ['Tagad saņemat rēķinu par pamatiem, un sākam karkasu.', 'Tagad saņemat rēķinu par karkasu. Nākamais ir jumts, logi un durvis.', 'Tagad saņemat rēķinu par šo posmu, un sākam apdari.', 'Pēdējais rēķins, un atslēga ir jūsu.'];
    let n = 0;
    const rada = () => r.forEach((e, i) => { e.className = i < n ? 'ok' : i === n ? 'tagad' : ''; });
    ak.addEventListener('click', (e) => {
      if (!e.target.closest('button')) return;
      st.textContent = ko[n++]; rada();
      if (n < r.length) r[n].querySelector('button').focus({ preventScroll: true });
    });
    rada();
  }
  const b = document.querySelector('.posmi');
  if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const zems = matchMedia('(max-height: 520px)'); // telefons guļus: rādām visu uzreiz
  const z = b.querySelector('svg'), li = [...b.querySelectorAll('li')];
  let bija = -1, gaida = false;
  const lasa = () => {
    gaida = false;
    b.classList.toggle('kustas', !zems.matches);
    if (zems.matches) { z.dataset.p = 5; b.classList.remove('vakars'); bija = -1; return; }
    const k = b.getBoundingClientRect(), p = Math.max(0, Math.min(1, -k.top / (k.height - innerHeight)));
    const n = Math.min(5, 1 + Math.floor(p * 5.2));
    if (n === bija) return;
    bija = n; z.dataset.p = n; b.classList.toggle('vakars', n === 5);
    li.forEach((e, i) => e.classList.toggle('nu', i === Math.max(0, n - 1)));
  };
  const prasa = () => { if (!gaida) { gaida = true; requestAnimationFrame(lasa); } };
  addEventListener('scroll', prasa, { passive: true }); addEventListener('resize', prasa); lasa();
})();
