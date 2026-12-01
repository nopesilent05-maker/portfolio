/* =========================================================================
   extras.js — background parallax + tombol kembali ke atas
   Dipakai di index.html dan proyek.html.
   ========================================================================= */
import { isReduced, scrollToEl } from './animations.js';
import { icon } from './icons.js';

/* Bentuk geometris garis yang melayang (lapisan tercepat). */
const SHAPES = [
  ['ring', 8, 115, 120], ['square', 84, 150, 70], ['tri', 70, 215, 90], ['ring', 18, 265, 60],
  ['square', 12, 330, 110], ['ring', 88, 360, 150], ['tri', 30, 420, 70], ['square', 64, 470, 90],
  ['ring', 6, 520, 90], ['tri', 80, 560, 110],
].map(([k, x, y, size]) => `<b class="pshape pshape--${k}" style="left:${x}vw;top:${y}vh;width:${size}px;height:${size}px"></b>`).join('');

/* Lapisan latar yang bergerak dengan kecepatan berbeda saat di-scroll,
   plus kata besar transparan di belakang setiap bagian. */
export function initParallax({ words = {} } = {}) {
  const bg = document.createElement('div');
  bg.className = 'pbg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = `
    <div class="pbg__layer pbg__grid" data-speed="0.12"></div>
    <div class="pbg__layer pbg__stars pbg__stars--far" data-speed="0.05"></div>
    <div class="pbg__layer pbg__stars pbg__stars--near" data-speed="0.22"></div>
    <div class="pbg__layer pbg__orbs" data-speed="0.35"><i></i><i></i><i></i><i></i></div>
    <div class="pbg__layer pbg__shapes" data-speed="0.6">${SHAPES}</div>`;
  document.body.prepend(bg);

  Object.entries(words).forEach(([id, word]) => {
    const sec = document.getElementById(id); if (!sec) return;
    const w = document.createElement('span');
    w.className = 'sec__word'; w.setAttribute('aria-hidden', 'true'); w.textContent = word;
    sec.prepend(w);
  });

  const layers = [...bg.querySelectorAll('[data-speed]')];
  const wordEls = [...document.querySelectorAll('.sec__word')];
  const shapes = [...bg.querySelectorAll('.pshape')];
  let ticking = false;
  const update = () => {
    ticking = false;
    if (isReduced()) { layers.concat(wordEls).forEach((el) => { el.style.transform = ''; }); return; }
    const y = window.scrollY; const vh = window.innerHeight;
    layers.forEach((el) => { el.style.transform = `translate3d(0, ${(-y * Number(el.dataset.speed)).toFixed(1)}px, 0)`; });
    shapes.forEach((el, i) => { el.style.rotate = `${((y * (i % 2 ? 0.05 : -0.04)) % 360).toFixed(1)}deg`; });
    wordEls.forEach((el, i) => {
      const r = el.parentElement.getBoundingClientRect();
      const p = (r.top + r.height / 2 - vh / 2) / vh; // -1 … 1 saat melewati layar
      const dir = i % 2 ? 1 : -1;
      el.style.transform = `translate3d(${(p * 26 * dir).toFixed(2)}vw, ${(p * 110).toFixed(1)}px, 0)`;
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

/* Tombol bulat di kanan bawah, muncul setelah halaman di-scroll. */
export function initBackToTop() {
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'to-top'; btn.setAttribute('aria-label', 'Kembali ke atas');
  btn.innerHTML = icon('arrow-down', 'to-top__ico');
  document.body.appendChild(btn);
  const sync = () => btn.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.6);
  window.addEventListener('scroll', sync, { passive: true });
  sync();
  btn.addEventListener('click', () => {
    scrollToEl(document.body);
  });
}
