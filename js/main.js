/* =========================================================================
   main.js — urutan boot landing page
   loader → isi halaman → semesta 3D di hero (dengan intro singkat otomatis)
   ========================================================================= */
import { createUniverse, webglAvailable } from './scene.js';
import { renderPage, renderNav, icon } from './render.js';
import { initNavigation } from './navigation.js';
import { introReveal, initReveal, initSmoothScroll, stopSmoothScroll, isReduced } from './animations.js';
import { initParallax, initBackToTop } from './extras.js';

const $ = (s) => document.querySelector(s);
const html = document.documentElement;
const body = document.body;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ------------------------------------------------------------ loader */
const loader = { shown: 0, target: 0, raf: 0 };
function setProgress(p, label) {
  loader.target = Math.max(loader.target, p);
  if (label) $('#loader-step').textContent = label;
  $('#loader-bar').style.transform = `scaleX(${loader.target})`;
  if (!loader.raf) {
    const tick = () => {
      loader.shown += (loader.target - loader.shown) * 0.2;
      if (Math.abs(loader.target - loader.shown) < 0.004) loader.shown = loader.target;
      $('#loader-num').textContent = Math.round(loader.shown * 100);
      loader.raf = loader.shown < loader.target ? requestAnimationFrame(tick) : 0;
    };
    loader.raf = requestAnimationFrame(tick);
  }
}

function detectQuality() {
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  return cores <= 4 || mem <= 4 || coarse ? 'low' : 'high';
}

/* ------------------------------------------------------------ tombol animasi (di footer) */
function initMotionToggle(scene) {
  const btn = $('#motion-btn');
  const sync = () => {
    const reduced = isReduced();
    btn.setAttribute('aria-pressed', String(reduced));
    btn.textContent = reduced ? 'Nyalakan animasi' : 'Matikan animasi';
    scene?.setReducedMotion(reduced);
  };
  btn.addEventListener('click', () => {
    const next = isReduced() ? 'full' : 'reduced';
    html.dataset.motion = next;
    try { localStorage.setItem('motion', next); } catch { /* mode privat */ }
    if (next === 'reduced') stopSmoothScroll(); else initSmoothScroll();
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    sync();
  });
  sync();
}

/* ------------------------------------------------------------ boot */
async function boot() {
  setProgress(0.08, 'Menyiapkan konten');
  renderPage($('#main-content'));
  renderNav($('#topnav'), $('#menu-list'));
  document.querySelectorAll('[data-ico]').forEach((el) => { el.innerHTML = icon(el.dataset.ico); });

  await Promise.race([document.fonts?.ready, wait(2500)]);
  setProgress(0.25, 'Memuat huruf');

  let scene = null;
  if (webglAvailable()) {
    try {
      const labels = Object.fromEntries([...document.querySelectorAll('.portal-label')].map((l) => [l.dataset.portal, l]));
      scene = createUniverse($('#universe'), {
        quality: detectQuality(),
        reducedMotion: isReduced(),
        labels,
        onProgress: (p, label) => setProgress(0.25 + p * 0.72, label),
      });
      await Promise.race([scene.ready, wait(8000)]);
    } catch (err) {
      console.warn('[universe] WebGL gagal, memakai tampilan tanpa 3D.', err);
      scene = null;
    }
  }
  if (!scene) html.classList.add('no-webgl');

  initNavigation({ scene });
  initParallax({ words: { tentang: 'TENTANG', keahlian: 'KEAHLIAN', karya: 'KARYA', uiux: 'UI/UX', web: 'WEBSITE', pengalaman: 'PERJALANAN', kontak: 'HALO!' } });
  initBackToTop();
  initMotionToggle(scene);
  initReveal();
  initSmoothScroll();

  setProgress(1, 'Siap!');
  await wait(isReduced() ? 80 : 400);
  body.classList.remove('is-loading');
  introReveal();
  if (scene) scene.playIntro().then(() => body.classList.add('hero-ready'));
  else body.classList.add('hero-ready');
}

boot().catch((err) => {
  console.error(err);
  html.classList.add('no-webgl');
  body.classList.remove('is-loading');
  document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
});
