(() => {
  const s = document.querySelector('.salidz-bilde');
  if (s) { const r = s.querySelector('input'); const f = () => s.style.setProperty('--x', r.value + '%'); r.addEventListener('input', f); f(); }
  const ak = document.querySelector('.akts');
  if (ak) {
    const r = [...ak.querySelectorAll('li')], st = ak.querySelector('[role=status]');
    let n = 0;
    const rada = () => r.forEach((e, i) => {
      e.className = i < n ? 'ok' : i === n ? 'tagad' : '';
      e.querySelector('span').textContent = i < n ? 'Pieņemts, saņemat rēķinu' : i === n ? 'Gatavs pārbaudei' : 'Vēl nav sākts, nav jāmaksā';
    });
    ak.addEventListener('click', (e) => {
      if (!e.target.closest('button')) return;
      n++; rada();
      st.textContent = n < r.length ? 'Posms pieņemts. Tagad sākas nākamais: ' + r[n].querySelector('b').textContent.toLowerCase() + '.' : 'Visi posmi pieņemti. Māja ir gatava, varat ievākties.';
      if (n < r.length) r[n].querySelector('button').focus({ preventScroll: true });
    });
    rada();
  }
  const b = document.querySelector('.posmi');
  if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches || innerHeight < 560) return;
  b.classList.add('kustas');
  const z = b.querySelector('svg'), li = [...b.querySelectorAll('li')];
  let bija = -1, gaida = false;
  const lasa = () => {
    gaida = false;
    const k = b.getBoundingClientRect(), garums = k.height - innerHeight;
    const p = Math.max(0, Math.min(1, -k.top / garums));
    const n = k.top > innerHeight * .45 ? 0 : Math.min(5, 1 + Math.floor(p * 5.2));
    if (n === bija) return;
    bija = n; z.dataset.p = n;
    li.forEach((e, i) => { e.classList.toggle('ir', i < n); e.classList.toggle('nu', i === Math.max(0, n - 1)); });
  };
  const prasa = () => { if (!gaida) { gaida = true; requestAnimationFrame(lasa); } };
  addEventListener('scroll', prasa, { passive: true }); addEventListener('resize', prasa); lasa();
})();
