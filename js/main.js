/* =========================================================================
   main.js — boot sequence
   loader → (welcome → intro flight | deep link) → hub, plus global toggles
   ========================================================================= */
import { createUniverse, webglAvailable } from './scene.js';
import { renderRooms, renderHubUI, icon } from './render.js';
import { initNavigation, parseRoute } from './navigation.js';
import { introReveal, introExit, initCursor, initMagnetic, isReduced } from './animations.js';

const $ = (s) => document.querySelector(s);
const html = document.documentElement;
const body = document.body;
const setMode = (m) => { body.dataset.mode = m; };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ------------------------------------------------------------ loader */
const loader = { shown: 0, target: 0, raf: 0 };
function setProgress(p, label) {
  loader.target = Math.max(loader.target, p);
  if (label) $('#loader-step').textContent = label;
  $('#loader-bar').style.transform = `scaleX(${loader.target})`;
  if (!loader.raf) {
    const tick = () => {
      loader.shown += (loader.target - loader.shown) * 0.18;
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
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;
  return cores <= 4 || mem <= 4 || (coarse && small) ? 'low' : 'high';
}

/* ------------------------------------------------------------ motion toggle */
function initMotionToggle(scene) {
  const btn = $('#motion-btn');
  const sync = () => {
    const reduced = isReduced();
    btn.setAttribute('aria-pressed', String(reduced));
    btn.title = reduced ? 'Animasi sedang dikurangi — klik untuk animasi penuh' : 'Kurangi animasi';
    btn.querySelector('.util-btn__label').textContent = reduced ? 'Animasi dikurangi' : 'Kurangi animasi';
    scene?.setReducedMotion(reduced);
  };
  btn.addEventListener('click', () => {
    const next = isReduced() ? 'full' : 'reduced';
    html.dataset.motion = next;
    try { localStorage.setItem('motion', next); } catch { /* private mode */ }
    sync();
    document.dispatchEvent(new CustomEvent('motionchange'));
    $('#announcer').textContent = next === 'reduced' ? 'Animasi dikurangi' : 'Animasi penuh';
  });
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (e) => {
    let saved = null; try { saved = localStorage.getItem('motion'); } catch { /* */ }
    if (!saved) { html.dataset.motion = e.matches ? 'reduced' : 'full'; sync(); }
  });
  sync();
}

/* ------------------------------------------------------------ nebula parallax (cheap, CSS) */
function initNebula() {
  const el = document.querySelector('.nebula');
  window.addEventListener('pointermove', (e) => {
    if (isReduced()) return;
    el.style.setProperty('--nx', `${(e.clientX / window.innerWidth - 0.5) * -30}px`);
    el.style.setProperty('--ny', `${(e.clientY / window.innerHeight - 0.5) * -30}px`);
  }, { passive: true });
}

/* ------------------------------------------------------------ boot */
async function boot() {
  setProgress(0.06, 'Menyiapkan konten');
  renderRooms($('#main-content'));
  renderHubUI($('#portal-labels'), $('#dock'));
  document.querySelectorAll('[data-ico]').forEach((el) => { el.innerHTML = icon(el.dataset.ico); });
  $('#back-btn .back-btn__ico').innerHTML = icon('arrow-left');

  await Promise.race([document.fonts?.ready, wait(2500)]);
  setProgress(0.22, 'Memuat huruf');

  if (window.gsap && window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

  let scene = null;
  if (webglAvailable()) {
    try {
      const labels = Object.fromEntries([...document.querySelectorAll('.portal-label')].map((l) => [l.dataset.portal, l]));
      scene = createUniverse($('#universe'), {
        quality: detectQuality(),
        reducedMotion: isReduced(),
        labels,
        onProgress: (p, label) => setProgress(0.22 + p * 0.74, label),
      });
      await Promise.race([scene.ready, wait(8000)]);
    } catch (err) {
      console.warn('[universe] WebGL gagal, memakai tampilan sederhana.', err);
      scene = null;
    }
  }
  if (!scene) {
    html.classList.add('no-webgl');
    setProgress(0.9, 'Menyiapkan tampilan sederhana');
  }

  const nav = initNavigation({ scene, setMode });
  initMotionToggle(scene);
  initCursor();
  initMagnetic();
  initNebula();

  setProgress(1, 'Siap!');
  await wait(isReduced() ? 100 : 550);
  body.classList.remove('is-loading');

  const route = parseRoute();
  if (route.room) {
    // Deep link: skip the intro and go straight to the requested place.
    scene?.skipIntro();
    setMode('hub');
    nav.start();
  } else {
    setMode('welcome');
    introReveal();
    $('#enter-btn').focus({ preventScroll: true });
  }

  const toHub = () => {
    setMode('hub');
    if (location.hash !== '#/') history.replaceState(null, '', '#/');
  };

  $('#enter-btn').addEventListener('click', async () => {
    if (body.dataset.mode !== 'welcome') return;
    await introExit();
    setMode('intro');
    if (scene) await scene.playIntro();
    toHub();
    document.querySelector('.dock-card')?.focus({ preventScroll: true });
  });

  $('#skip-btn').addEventListener('click', () => {
    scene?.skipIntro();
    toHub();
    document.querySelector('.dock-card')?.focus({ preventScroll: true });
  });
}

boot().catch((err) => {
  console.error(err);
  html.classList.add('no-webgl');
  body.classList.remove('is-loading');
  setMode('hub');
});
