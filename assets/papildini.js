(() => {
  const h = document.querySelector('.site-header'), hero = document.querySelector('.hero');
  if (hero) { const f = () => h.classList.toggle('augsa', scrollY < 24); const im = hero.querySelector('img'), g = () => hero.classList.add('gatavs'); im && !im.complete ? (im.addEventListener('load', g), im.addEventListener('error', g)) : g(); setTimeout(g, 5000); addEventListener('scroll', f, { passive: true }); f(); }
  const s = document.querySelector('.salidz-bilde');
  if (s) { const r = s.querySelector('input'); const f = () => s.style.setProperty('--x', r.value + '%'); r.addEventListener('input', f); f();
    // līnija vienreiz pati pakustas, lai redz, ka to var vilkt
    let aiztikts = false; ['pointerdown', 'keydown'].forEach((e) => r.addEventListener(e, () => { aiztikts = true; }));
    const io = new IntersectionObserver((e) => { if (!e[0].isIntersecting) return; io.disconnect(); let t0;
      const solis = (t) => { t0 ??= t; const q = Math.min(1, (t - t0) / 2200); if (aiztikts) return; r.value = 50 - 34 * Math.sin(q * 2 * Math.PI) * (1 - q * .4); f(); if (q < 1) requestAnimationFrame(solis); };
      setTimeout(() => requestAnimationFrame(solis), 400); }, { threshold: .55 }); io.observe(s); }
  const l = document.querySelector('.lapina');
  if (l) {
    const forma = document.querySelector('.enquire'); let bija = false, pieForma = false;
    try { bija = !!sessionStorage.getItem('lapina'); } catch {}
    const ver = () => { l.classList.add('prom'); setTimeout(() => { l.hidden = true; }, 350); };
    const rada = () => {
      if (bija || pieForma || document.querySelector('.menu-button[aria-expanded=true]')) return;
      bija = true; try { sessionStorage.setItem('lapina', '1'); } catch {}
      l.classList.add('prom'); l.hidden = false; l.offsetHeight; l.classList.remove('prom');
    };
    new IntersectionObserver((e) => { pieForma = e[0].isIntersecting; if (pieForma && !l.hidden) ver(); }).observe(forma);
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { rada(); o.disconnect(); } }).observe(document.querySelector('.tumsa .foto'));
    setTimeout(rada, 15000);
    l.addEventListener('click', (e) => { if (e.target.closest('button,a')) ver(); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !l.hidden) ver(); });
  }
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
