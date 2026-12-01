/* =========================================================================
   animations.js — animasi teks hero, reveal saat scroll, smooth scroll (Lenis)
   Semua mengikuti pilihan "Matikan animasi" secara langsung.
   ========================================================================= */
export const isReduced = () => document.documentElement.dataset.motion === 'reduced';
const gsap = () => window.gsap;

let lenis = null;

/** Teks hero muncul bertahap. */
export function introReveal() {
  const g = gsap();
  const lines = document.querySelectorAll('[data-intro-line]');
  const items = document.querySelectorAll('[data-intro]');
  if (!g || isReduced()) { [...lines, ...items].forEach((el) => { el.style.opacity = 1; el.style.transform = 'none'; }); return; }
  g.set(lines, { yPercent: 110, opacity: 1 });
  g.set(items, { y: 24, opacity: 0 });
  g.timeline({ delay: 0.1 })
    .to(lines, { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12 })
    .to(items, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.07 }, 0.35);
}

/** Elemen [data-reveal] muncul halus saat masuk layar. */
export function initReveal(root = document) {
  // Kartu galeri ikut dianimasikan walau tidak diberi data-reveal di HTML.
  root.querySelectorAll('.jrow .work-card, .dev-card__media').forEach((el) => el.setAttribute('data-reveal', ''));
  // Semua isi lain ikut punya animasi masuk (kecil-kecil, bergantian).
  const ALL = [
    '.tl-item li', '.tags .tag', '.filters .chip', '.mini-features li', '.tool-chips li',
    '.case__title', '.case__kicker', '.case__summary', '.case__meta', '.case__actions .btn',
    '.dev-card__top', '.dev-card__kicker', '.dev-card__summary', '.dev-card__actions .btn',
    '.facts > div', '.profile-card .btn', '.skill-card__ico', '.contact__actions .btn', '.contact__title', '.site-foot > *',
    '.pj-crumbs', '.pj-kicker', '.pj-title', '.pj-summary', '.pj-meta__item', '.pj-tech', '.pj-actions .btn', '.pj-cover',
    '.pj-features li', '.pj-flow li', '.pj-shot', '.pj-callout', '.pj-group__head', '.pj-next', '.pj-foot .btn', '.pj-h2', '.pj-hint',
  ].join(',');
  root.querySelectorAll(ALL).forEach((el) => { if (!el.closest('.hero')) el.setAttribute('data-reveal', ''); });
  const els = [...root.querySelectorAll('[data-reveal]')];
  const secs = [...root.querySelectorAll('.sec')];
  if (isReduced() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in')); secs.forEach((s) => s.classList.add('is-shown')); return;
  }
  document.documentElement.classList.add('reveal-on');

  // Elemen yang dimulai terpotong (clip-path) tidak terdeteksi masuk layar,
  // jadi yang diamati adalah induknya.
  const CLIPPED = '.work-card, .dev-card__media, .case__visual, .profile-card, .sec-head';
  const watch = new Map();
  els.forEach((el) => {
    const t = el.matches(CLIPPED) ? el.parentElement : el;
    if (!watch.has(t)) watch.set(t, []);
    watch.get(t).push(el);
  });
  // Elemen yang masuk layar bersamaan muncul bergantian (stagger), urut dari atas-kiri.
  const show = (targets) => {
    const batch = targets.flatMap((t) => { io.unobserve(t); const list = watch.get(t) || []; watch.delete(t); return list; });
    batch.sort((a, b) => {
      const ra = a.getBoundingClientRect(); const rb = b.getBoundingClientRect();
      return Math.abs(ra.top - rb.top) > 24 ? ra.top - rb.top : ra.left - rb.left;
    });
    batch.forEach((el, i) => {
      if (el.classList.contains('is-in')) return;
      el.style.setProperty('--rd', `${Math.min(i * 85, 680)}ms`);
      el.classList.add('is-in');
      // setelah selesai, hapus jeda supaya efek hover tetap responsif
      setTimeout(() => { el.style.removeProperty('--rd'); el.classList.add('is-done'); }, 1400 + Math.min(i * 85, 680));
    });
  };
  const io = new IntersectionObserver((entries) => {
    show(entries.filter((e) => e.isIntersecting).map((e) => e.target));
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
  watch.forEach((_, t) => io.observe(t));
  // Kalau halaman melompat jauh (scroll cepat / klik menu), elemen yang sudah
  // terlewati tidak memicu observer — tampilkan juga.
  let ticking = false;
  const sweep = () => {
    ticking = false;
    const vh = window.innerHeight;
    const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
    const passed = [...watch.keys()].filter((t) => t.getBoundingClientRect().top < vh * (atEnd ? 1 : 0.92));
    if (passed.length) show(passed);
    if (!watch.size) window.removeEventListener('scroll', onScroll);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(sweep); } };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Efek tingkat section (kata latar meluncur, garis cahaya) — sekali saja.
  const so = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-shown'); so.unobserve(e.target); } });
  }, { threshold: 0.12 });
  secs.forEach((s) => so.observe(s));
}

/** Smooth scroll untuk mouse/trackpad (dimatikan saat animasi dimatikan). */
export function initSmoothScroll() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (lenis || isReduced() || !window.Lenis || !fine) return;
  lenis = new window.Lenis({ lerp: 0.12, smoothWheel: true });
  const raf = (t) => { lenis?.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
export function stopSmoothScroll() { lenis?.destroy(); lenis = null; }
export function pauseScroll(on) { if (lenis) (on ? lenis.stop() : lenis.start()); }

/** Gulir ke elemen, memperhitungkan tinggi bar atas. */
export function scrollToEl(el) {
  if (!el) return;
  const offset = -(document.getElementById('topbar')?.offsetHeight || 0) + 1;
  if (lenis) { lenis.scrollTo(el, { offset, duration: 1.2 }); return; }
  const top = el.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top, behavior: isReduced() ? 'auto' : 'smooth' });
}
