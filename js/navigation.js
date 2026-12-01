/* =========================================================================
   navigation.js — landing page satu halaman
   Menu atas + menu ponsel, penanda bagian aktif, galeri masonry dengan
   filter, dan penampil gambar. Detail proyek ada di halaman proyek.html.
   ========================================================================= */
import { PORTALS, findWork, profile } from './render.js';
import { isReduced, scrollToEl, pauseScroll } from './animations.js';
import { initLightbox } from './lightbox.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gsap = () => window.gsap;

export function initNavigation({ scene }) {
  const body = document.body;
  const topbar = $('#topbar');
  const menu = $('#menu'); const menuBtn = $('#menu-btn');
  const announcer = $('#announcer');
  const lightbox = initLightbox();

  /* ---------------------------------------------------------- tautan # → gulir halus */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    closeMenu(false);
    scrollToEl(el);
    history.replaceState(null, '', id === 'beranda' ? location.pathname : `#${id}`);
  });

  /* ---------------------------------------------------------- bar atas + bagian aktif */
  const onScroll = () => {
    const y = window.scrollY; const h = window.innerHeight;
    topbar.classList.toggle('is-solid', y > 30);
    scene?.setRoomScroll(Math.min(y / h, 1.2), y > h * 1.05);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      $$('[data-nav]').forEach((l) => l.setAttribute('aria-current', String(l.dataset.nav === e.target.id)));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach((s) => spy.observe(s));

  /* ---------------------------------------------------------- menu ponsel */
  function openMenu() {
    menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.querySelector('.menu-btn__label').textContent = 'Tutup';
    body.classList.add('menu-open'); pauseScroll(true);
    const g = gsap();
    if (g && !isReduced()) g.fromTo($$('.menu__list > li', menu), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.04 });
    menu.querySelector('a')?.focus({ preventScroll: true });
  }
  function closeMenu(returnFocus = true) {
    if (menu.hidden) return;
    menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.querySelector('.menu-btn__label').textContent = 'Menu';
    body.classList.remove('menu-open'); pauseScroll(false);
    if (returnFocus) menuBtn.focus({ preventScroll: true });
  }
  menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  $('#menu-contact').innerHTML = `<a href="mailto:${profile.email}">${profile.email}</a><br><a href="https://wa.me/${profile.whatsapp}" target="_blank" rel="noopener">WhatsApp ${profile.whatsappDisplay}</a>`;
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) closeMenu(); });

  /* ---------------------------------------------------------- objek 3D di hero */
  if (scene) {
    scene.on('select', (id) => scrollToEl(document.getElementById(PORTALS[id].target)));
    scene.on('hover', (id) => {
      $$('.portal-label').forEach((l) => l.classList.toggle('is-active', l.dataset.portal === id));
      $('#universe').style.cursor = id ? 'pointer' : '';
    });
  }
  $('#portal-labels')?.addEventListener('pointerover', (e) => { const l = e.target.closest('[data-portal]'); if (l) scene?.hover(l.dataset.portal); });
  $('#portal-labels')?.addEventListener('pointerout', (e) => { if (e.target.closest('[data-portal]')) scene?.hover(null); });

  /* ---------------------------------------------------------- galeri masonry */
  const gallery = $('#gallery');
  const cards = $$('.work-card', gallery);
  let filter = 'all';
  const colCount = () => { const w = gallery.clientWidth; return w >= 1100 ? 4 : w >= 720 ? 3 : 2; };
  // Kartu ditaruh berurutan ke kolom yang paling pendek → rapat, tanpa celah.
  function layoutMasonry() {
    const n = colCount();
    const cols = Array.from({ length: n }, () => { const c = document.createElement('div'); c.className = 'masonry__col'; return c; });
    const heights = new Array(n).fill(0);
    cards.forEach((c) => {
      const on = filter === 'all' || c.dataset.category === filter;
      c.hidden = !on;
      if (!on) return;
      const k = heights.indexOf(Math.min(...heights));
      cols[k].appendChild(c);
      heights[k] += 1 / Number(c.dataset.ratio) + 0.16; // tinggi gambar + keterangan
    });
    gallery.replaceChildren(...cols);
    gallery.dataset.cols = n;
  }
  layoutMasonry();
  let lastCols = colCount();
  new ResizeObserver(() => { const n = colCount(); if (n !== lastCols) { lastCols = n; layoutMasonry(); } }).observe(gallery);

  $('#karya').addEventListener('click', (e) => {
    const card = e.target.closest('[data-work]');
    if (card) {
      const w = findWork(card.dataset.work);
      if (w) lightbox.open(w.images.map((im) => ({ src: im.lg, alt: im.alt })), 0, w.title, card);
      return;
    }
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    filter = chip.dataset.filter;
    $$('[data-filter]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    layoutMasonry();
    const shown = cards.filter((c) => !c.hidden);
    const g = gsap();
    if (g && !isReduced()) g.fromTo(shown, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.03 });
    announcer.textContent = `${shown.length} karya ditampilkan`;
  });
  document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') e.target.classList.add('is-loaded'); }, true);
  $$('img').forEach((img) => { if (img.complete) img.classList.add('is-loaded'); });

  /* tautan langsung (#bagian) saat halaman dibuka, termasuk alamat lama (#/...) */
  const hash = location.hash.replace(/^#\/?/, '');
  if (hash) {
    const map = { about: 'tentang', design: 'karya', dev: 'web', contact: 'kontak', work: 'karya' };
    const [first] = hash.split('/');
    const el = document.getElementById(map[first] || first);
    if (el) setTimeout(() => scrollToEl(el), 100);
  }
}
