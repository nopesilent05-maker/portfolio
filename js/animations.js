/* =========================================================================
   animations.js — GSAP / ScrollTrigger / Lenis helpers, cursor, magnetic,
   tilt. Everything checks `isReduced()` so Reduce Motion is honoured live.
   ========================================================================= */
export const isReduced = () => document.documentElement.dataset.motion === 'reduced';
const fine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const gsap = () => window.gsap;

/* ------------------------------------------------------------ welcome text */
export function introReveal() {
  const g = gsap();
  const lines = document.querySelectorAll('[data-intro-line]');
  const items = document.querySelectorAll('[data-intro]');
  if (!g || isReduced()) { [...lines, ...items].forEach((el) => { el.style.opacity = 1; }); return; }
  g.set(lines, { yPercent: 110, opacity: 1 });
  g.set(items, { y: 24, opacity: 0 });
  const tl = g.timeline({ delay: 0.15 });
  tl.to(lines, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.12 })
    .to(items, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08 }, 0.5);
  return tl;
}

export function introExit() {
  const g = gsap();
  if (!g || isReduced()) return Promise.resolve();
  return new Promise((res) => {
    g.to('[data-intro-line]', { yPercent: -110, duration: 0.8, ease: 'expo.in', stagger: 0.06 });
    g.to('[data-intro]', { y: -20, opacity: 0, duration: 0.5, ease: 'power2.in', stagger: 0.03, onComplete: res });
  });
}

/* ------------------------------------------------------------ rooms */
let roomCtx = null;
let lenis = null;

/** Smooth scroll + reveal animations for one room. Returns a cleanup fn. */
export function activateRoom(roomEl, { onScroll } = {}) {
  deactivateRoom();
  const scroller = roomEl.querySelector('[data-scroll]');
  const content = scroller.firstElementChild;
  const g = gsap(); const ST = window.ScrollTrigger;
  const reduced = isReduced();

  if (!reduced && window.Lenis && fine()) {
    lenis = new window.Lenis({ wrapper: scroller, content, lerp: 0.1, smoothWheel: true });
    const raf = (t) => lenis && lenis.raf(t * 1000);
    g?.ticker.add(raf);
    lenis._raf = raf;
    if (ST) lenis.on('scroll', ST.update);
  }

  const handler = () => {
    const y = scroller.scrollTop; const h = scroller.clientHeight;
    onScroll?.(y, h, scroller.scrollHeight);
  };
  scroller.addEventListener('scroll', handler, { passive: true });
  handler();

  // hero title + hero items
  const words = roomEl.querySelectorAll('.room__title .w > span, .contact-hero__title .w > span');
  const heroItems = roomEl.querySelectorAll('[data-hero]');
  if (g && !reduced) {
    g.fromTo(words, { yPercent: 115 }, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.07, delay: 0.1 });
    g.fromTo(heroItems, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.35 });
  } else {
    g?.set([words, heroItems], { clearProps: 'all' });
  }

  // reveals
  let io = null;
  if (!reduced) {
    roomEl.classList.add('is-animated');
    // Clipped elements report zero intersection, so image reveals observe their parent.
    const targets = new Map();
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        (targets.get(e.target) || []).forEach((el) => el.classList.add('is-in'));
        io.unobserve(e.target);
      });
    }, { root: scroller, rootMargin: '0px 0px -8% 0px', threshold: 0.02 });
    roomEl.querySelectorAll('[data-reveal], [data-reveal-img]').forEach((el) => {
      el.classList.remove('is-in');
      const t = el.hasAttribute('data-reveal-img') ? el.parentElement : el;
      if (!targets.has(t)) targets.set(t, []);
      targets.get(t).push(el);
      io.observe(t);
    });
  } else {
    roomEl.classList.remove('is-animated');
  }

  // scroll-linked details
  const triggers = [];
  if (g && ST && !reduced) {
    const prog = roomEl.querySelector('.timeline__progress');
    if (prog) triggers.push(ST.create({ scroller, trigger: prog.parentElement, start: 'top 70%', end: 'bottom 60%', scrub: true, animation: g.fromTo(prog, { scaleY: 0 }, { scaleY: 1, ease: 'none' }) }));
    roomEl.querySelectorAll('[data-parallax]').forEach((el, i) => {
      triggers.push(ST.create({ scroller, trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, animation: g.fromTo(el, { y: 40 + (i % 3) * 20 }, { y: -40 - (i % 3) * 20, ease: 'none' }) }));
    });
    roomEl.querySelectorAll('.room__hero-text, .contact-hero > *').forEach((el) => {
      triggers.push(ST.create({ scroller, trigger: el.closest('.room__hero, .contact-hero'), start: 'top top', end: 'bottom top', scrub: true, animation: g.to(el, { y: -80, opacity: 0.15, ease: 'none' }) }));
    });
  }
  const tiltOff = initTilt(roomEl);

  roomCtx = () => {
    scroller.removeEventListener('scroll', handler);
    io?.disconnect();
    triggers.forEach((t) => { t.animation?.progress(0).kill(); t.kill(); });
    tiltOff();
    if (lenis) { g?.ticker.remove(lenis._raf); lenis.destroy(); lenis = null; }
  };
  return roomCtx;
}

export function deactivateRoom() { roomCtx?.(); roomCtx = null; }

export function scrollRoomTo(roomEl, target, instant) {
  const scroller = roomEl.querySelector('[data-scroll]');
  const el = typeof target === 'string' ? roomEl.querySelector(target) : target;
  if (!el) return;
  const top = el.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 90;
  if (lenis && !instant) lenis.scrollTo(top, { duration: 1.4 });
  else scroller.scrollTo({ top, behavior: instant || isReduced() ? 'auto' : 'smooth' });
}

/* ------------------------------------------------------------ tilt (dev panels) */
function initTilt(root) {
  if (isReduced() || !fine()) return () => {};
  const panels = [...root.querySelectorAll('[data-tilt]')];
  const fns = panels.map((p) => {
    const move = (e) => {
      const r = p.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
      p.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    };
    const leave = () => { p.style.transform = ''; };
    p.addEventListener('pointermove', move); p.addEventListener('pointerleave', leave);
    return () => { p.removeEventListener('pointermove', move); p.removeEventListener('pointerleave', leave); };
  });
  return () => fns.forEach((f) => f());
}

/* ------------------------------------------------------------ magnetic buttons */
export function initMagnetic() {
  document.addEventListener('pointermove', (e) => {
    if (isReduced() || !fine()) return;
    const el = e.target.closest?.('.magnetic');
    document.querySelectorAll('.magnetic.is-mag').forEach((m) => { if (m !== el) { m.classList.remove('is-mag'); m.style.transform = ''; } });
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2); const y = e.clientY - (r.top + r.height / 2);
    el.classList.add('is-mag');
    el.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
  }, { passive: true });
}

/* ------------------------------------------------------------ custom cursor */
export function initCursor() {
  const el = document.getElementById('cursor'); const text = document.getElementById('cursor-text');
  if (!el) return;
  const pos = { x: -100, y: -100 }; const ring = { x: -100, y: -100 };
  const dot = el.querySelector('.cursor__dot'); const ringEl = el.querySelector('.cursor__ring');
  let active = false;
  const enable = () => {
    const on = fine() && !isReduced();
    document.documentElement.classList.toggle('has-cursor', on);
    active = on;
  };
  enable();
  window.matchMedia('(hover: hover) and (pointer: fine)').addEventListener?.('change', enable);
  document.addEventListener('motionchange', enable);

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    pos.x = e.clientX; pos.y = e.clientY;
    const t = e.target.closest?.('a, button, [data-cursor], input, label, .chip');
    const label = e.target.closest?.('[data-cursor]')?.dataset.cursor;
    el.classList.toggle('is-hover', !!t && !label);
    el.classList.toggle('is-label', !!label);
    if (label) text.textContent = label;
  }, { passive: true });
  document.addEventListener('pointerleave', () => el.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => el.classList.remove('is-hidden'));

  const loop = () => {
    if (active) {
      ring.x += (pos.x - ring.x) * 0.2; ring.y += (pos.y - ring.y) * 0.2;
      dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      ringEl.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/** Hub canvas hover → cursor label ("Enter" over a portal, "Drag" elsewhere). */
export function cursorLabel(label) {
  const el = document.getElementById('cursor'); const text = document.getElementById('cursor-text');
  if (!el) return;
  el.classList.toggle('is-label', !!label);
  if (label) text.textContent = label;
}

/* ------------------------------------------------------------ warp transition */
export function warpIn({ x, y, label }) {
  const w = document.getElementById('warp'); const g = gsap();
  document.getElementById('warp-label').textContent = label || '';
  w.style.setProperty('--wx', `${x}px`); w.style.setProperty('--wy', `${y}px`);
  if (!g || isReduced()) {
    w.style.visibility = 'visible'; w.style.clipPath = 'none'; w.style.opacity = 1;
    return new Promise((r) => setTimeout(r, 120));
  }
  return new Promise((res) => {
    g.set(w, { visibility: 'visible', opacity: 1, clipPath: `circle(0% at ${x}px ${y}px)` });
    g.fromTo(w.querySelector('.warp__ring'), { scale: 0.1, opacity: 1 }, { scale: 3, opacity: 0, duration: 0.8, ease: 'power2.out' });
    g.fromTo('#warp-label', { opacity: 0, letterSpacing: '0.6em' }, { opacity: 1, letterSpacing: '0.3em', duration: 0.6, delay: 0.15 });
    g.to(w, { clipPath: `circle(150% at ${x}px ${y}px)`, duration: 0.75, ease: 'expo.in', onComplete: res });
  });
}

export function warpOut() {
  const w = document.getElementById('warp'); const g = gsap();
  if (!g || isReduced()) { w.style.visibility = 'hidden'; w.style.opacity = 0; return Promise.resolve(); }
  return new Promise((res) => {
    g.to(w, { opacity: 0, duration: 0.7, ease: 'power2.out', delay: 0.05, onComplete: () => { g.set(w, { visibility: 'hidden' }); res(); } });
  });
}

/** Quick cover used when jumping between rooms without the 3D flight. */
export function fadeCover(on) {
  const w = document.getElementById('warp'); const g = gsap();
  document.getElementById('warp-label').textContent = '';
  if (!g || isReduced()) { w.style.visibility = on ? 'visible' : 'hidden'; w.style.clipPath = 'none'; w.style.opacity = on ? 1 : 0; return Promise.resolve(); }
  return new Promise((res) => {
    if (on) { g.set(w, { visibility: 'visible', clipPath: 'none', opacity: 0 }); g.to(w, { opacity: 1, duration: 0.45, ease: 'power2.in', onComplete: res }); }
    else g.to(w, { opacity: 0, duration: 0.6, ease: 'power2.out', onComplete: () => { g.set(w, { visibility: 'hidden' }); res(); } });
  });
}
