{
  // coverage: the 3D body loads only when the visitor gets close to it
  const atlas = document.querySelector('.atlas'), stage = atlas.querySelector('.stage'), regs = [...atlas.querySelectorAll('.regs button')], tour = atlas.querySelector('.tour');
  const line = stage.querySelector('path'), dot = stage.querySelector('circle'), still = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = matchMedia('(max-width:760px)');
  let scan = null, at = regs[0], timer = 0, touring = !still, visible = false, a0 = null, lead = 0;
  const anchor = () => { const s = stage.getBoundingClientRect(), r = at.getBoundingClientRect(), left = regs.indexOf(at) < 4; a0 = [(left ? r.right : r.left) - s.left, r.top - s.top, left]; };
  const pick = (b) => { if (b === at && scan) return; at = b; regs.forEach((p) => p.setAttribute('aria-pressed', p === b)); anchor(); stage.classList.remove('lead'); clearTimeout(lead); lead = setTimeout(() => stage.classList.toggle('lead', b.dataset.k !== 'water'), still ? 0 : 750); scan && scan.go(b.dataset.k); };
  const next = () => { clearTimeout(timer); if (touring && visible && scan && !phone.matches) timer = setTimeout(() => { pick(regs[(regs.indexOf(at) + 1) % regs.length]); next(); }, at.dataset.k === 'water' ? 7600 : 5200); };
  const setTour = (on) => { touring = on; scan && scan.calm(!on); tour.classList.toggle('off', !on); tour.lastElementChild.textContent = on ? 'Pause' : 'Play'; next(); };
  regs.forEach((b) => b.addEventListener('click', () => { touring = false; clearTimeout(timer); pick(b); }));
  tour.addEventListener('click', () => setTour(tour.classList.contains('off')));
  const frame = (x, y) => { if (!a0) return; const [ax, ay, left] = a0, mx = left ? Math.min(ax + 70, x - 20) : Math.max(ax - 70, x + 20); line.setAttribute('d', `M${ax} ${ay}H${mx}L${x} ${y}`); dot.setAttribute('cx', x); dot.setAttribute('cy', y); };
  addEventListener('resize', anchor);
  new IntersectionObserver(async ([e], o) => {
    if (!e.isIntersecting) return; o.disconnect();
    try {
      const m = await import('./scan3d.js'); scan = await m.start(stage, { still, onFrame: frame });
      scan.go(at.dataset.k); anchor(); stage.classList.add('on'); stage.classList.toggle('lead', at.dataset.k !== 'water'); tour.hidden = still;
      new IntersectionObserver(([v]) => { visible = v.isIntersecting; scan.play(visible); next(); }, { threshold: .15 }).observe(stage);
    } catch (err) { console.warn('3D view not available, showing the picture', err); }
  }, { rootMargin: '900px 0px' }).observe(atlas);
  // on phones the picture stays in view and follows the area being read
  const follow = new IntersectionObserver((es) => { if (phone.matches) for (const e of es) if (e.isIntersecting) pick(e.target); }, { rootMargin: '-64% 0px -34% 0px' });
  regs.forEach((b) => follow.observe(b));
  const menu = document.getElementById('menu'), nav = document.getElementById('nav');
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
  const bar = document.getElementById('mbar'), seen = new Map();
  const io = new IntersectionObserver((es) => { es.forEach((e) => seen.set(e.target, e.isIntersecting)); bar.classList.toggle('on', ![...seen.values()].some(Boolean)); });
  document.querySelectorAll('.hero .act,#packages,#compare,.end').forEach((e) => { seen.set(e, true); io.observe(e); });
}
