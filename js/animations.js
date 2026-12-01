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
  const els = [...root.querySelectorAll('[data-reveal]')];
  if (isReduced() || !('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('is-in')); return; }
  document.documentElement.classList.add('reveal-on');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
  els.forEach((el) => io.observe(el));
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
