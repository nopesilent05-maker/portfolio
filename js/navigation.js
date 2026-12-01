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

  /* ---------------------------------------------------------- galeri: baris rata (justified)
     Gambar dibagi ke beberapa baris; tiap baris diskalakan sampai pas selebar
     galeri, jadi sisi kiri, kanan, dan bawah selalu rata. */
  const gallery = $('#gallery');
  const cards = $$('.work-card', gallery);
  let filter = 'all';
  // Bagi daftar (urutan tetap) ke k baris dengan total rasio yang paling merata.
  function partition(ratios, k) {
    const n = ratios.length; const pre = [0];
    ratios.forEach((r) => pre.push(pre[pre.length - 1] + r));
    const ideal = pre[n] / k;
    const cost = (i, j) => (pre[j] - pre[i] - ideal) ** 2;
    const dp = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(Infinity));
    const cut = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(0));
    dp[0][0] = 0;
    for (let r = 1; r <= k; r++) {
      for (let j = r; j <= n; j++) {
        for (let i = r - 1; i < j; i++) {
          const c = dp[r - 1][i] + cost(i, j);
          if (c < dp[r][j]) { dp[r][j] = c; cut[r][j] = i; }
        }
      }
    }
    const rows = []; let end = n;
    for (let r = k; r >= 1; r--) { const start = cut[r][end]; rows.unshift([start, end]); end = start; }
    return rows;
  }
  function layoutGallery() {
    const W = gallery.clientWidth; if (!W) return;
    const gap = W < 640 ? 8 : 14;
    const target = W >= 1100 ? 290 : W >= 720 ? 230 : 150;
    const items = cards.filter((c) => { const on = filter === 'all' || c.dataset.category === filter; c.hidden = !on; return on; });
    const ratios = items.map((c) => Number(c.dataset.ratio));
    const total = ratios.reduce((a, b) => a + b, 0);
    const k = Math.max(1, Math.min(items.length, Math.round((total * target) / W)));
    const rows = items.length ? partition(ratios, k) : [];
    const els = rows.map(([i, j]) => {
      const row = document.createElement('div'); row.className = 'jrow';
      const sum = ratios.slice(i, j).reduce((a, b) => a + b, 0);
      const h = Math.min((W - gap * (j - i - 1)) / sum, target * 1.7);
      for (let x = i; x < j; x++) { items[x].style.width = `${Math.floor(ratios[x] * h)}px`; row.appendChild(items[x]); }
      return row;
    });
    const hiddenBox = document.createElement('div'); hiddenBox.hidden = true;
    cards.filter((c) => c.hidden).forEach((c) => hiddenBox.appendChild(c));
    gallery.style.setProperty('--gap', `${gap}px`);
    gallery.replaceChildren(...els, hiddenBox);
  }
  layoutGallery();
  let lastW = gallery.clientWidth;
  new ResizeObserver(() => { const w = gallery.clientWidth; if (Math.abs(w - lastW) > 2) { lastW = w; layoutGallery(); } }).observe(gallery);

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
    layoutGallery();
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
