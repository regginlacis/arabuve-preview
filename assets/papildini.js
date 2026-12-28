(() => {
  const h = document.querySelector('.site-header'), hero = document.querySelector('.hero');
  if (hero || document.querySelector('.paldies')) { const f = () => h.classList.toggle('augsa', scrollY < 24); addEventListener('scroll', f, { passive: true }); f(); }
  const te = document.querySelector('[data-tests]');
  if (te && location.search === '?tests') { te.hidden = false; document.querySelector('[data-ists]').hidden = true; }
  const st0 = document.querySelector('.stasts');
  if (st0) { st0.classList.add('gaida'); new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { st0.classList.remove('gaida'); o.disconnect(); } }, { threshold: .6 }).observe(st0); }
  const sel = document.querySelector('.enquiry select');
  if (sel) {
    const c = document.createElement('div'); c.className = 'cipi'; sel.classList.add('slepts'); sel.tabIndex = -1;
    [...sel.options].filter((o) => o.value && o.index).forEach((o) => { const p = document.createElement('button'); p.type = 'button'; p.textContent = o.text; p.setAttribute('aria-pressed', 'false');
      p.onclick = () => { sel.value = o.value; [...c.children].forEach((x) => x.setAttribute('aria-pressed', String(x === p))); ['input', 'change'].forEach((n) => sel.dispatchEvent(new Event(n, { bubbles: true }))); }; c.append(p); });
    sel.after(c);
  }
  const s = document.querySelector('.salidz-bilde');
  if (s) { const r = s.querySelector('input'); const f = () => s.style.setProperty('--x', r.value + '%'); r.addEventListener('input', f); f();
    // līnija vienreiz pati pakustas, lai redz, ka to var vilkt
    let aiztikts = false; ['pointerdown', 'keydown'].forEach((e) => r.addEventListener(e, () => { aiztikts = true; }));
    const io = new IntersectionObserver((e) => { if (!e[0].isIntersecting) return; io.disconnect(); let t0;
      const solis = (t) => { t0 ??= t; const q = Math.min(1, (t - t0) / 2200); if (aiztikts) return; r.value = 50 - 34 * Math.sin(q * 2 * Math.PI) * (1 - q * .4); f(); if (q < 1) requestAnimationFrame(solis); };
      setTimeout(() => requestAnimationFrame(solis), 400); }, { threshold: .55 }); io.observe(s); }
  const sk = document.querySelector('.slidi');
  if (sk) { const o = sk.children[1]; sk.scrollLeft = o.offsetLeft + o.offsetWidth / 2 - sk.clientWidth / 2; }
  if (sk) document.querySelector('.bultas').addEventListener('click', (e) => { const p = e.target.closest('button'); if (!p) return;
    const f = [...sk.children], v = sk.scrollLeft + sk.clientWidth / 2, c = (x) => x.offsetLeft + x.offsetWidth / 2;
    let i = f.reduce((a, x, k) => (Math.abs(c(x) - v) < Math.abs(c(f[a]) - v) ? k : a), 0); i = (i + +p.dataset.s + f.length) % f.length;
    sk.scrollTo({ left: c(f[i]) - sk.clientWidth / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  const l = document.querySelector('.lapina');
  if (l) {
    const forma = document.querySelector('.enquire'); let bija = false, pieForma = false;
    try { bija = !!sessionStorage.getItem('lapina'); } catch {}
    const ver = () => { l.classList.add('prom'); setTimeout(() => { l.hidden = true; }, 350); };
    const rada = () => {
      if (bija || pieForma || scrollY < innerHeight || document.querySelector('.menu-button[aria-expanded=true]')) return;
      bija = true; try { sessionStorage.setItem('lapina', '1'); } catch {}
      l.classList.add('prom'); l.hidden = false; l.offsetHeight; l.classList.remove('prom');
    };
    new IntersectionObserver((e) => { pieForma = e[0].isIntersecting; if (pieForma && !l.hidden) ver(); }).observe(forma);
    new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { rada(); o.disconnect(); } }).observe(document.querySelector('.pari'));
    const pulk = setInterval(() => { rada(); if (bija) clearInterval(pulk); }, 25000);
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
    li.forEach((e, i) => e.classList.toggle('ir', i < n)); li.forEach((e, i) => e.classList.toggle('nu', i === Math.max(0, n - 1)));
  };
  const prasa = () => { if (!gaida) { gaida = true; requestAnimationFrame(lasa); } };
  addEventListener('scroll', prasa, { passive: true }); addEventListener('resize', prasa); lasa();
})();
