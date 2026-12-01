/* =========================================================================
   navigation.js — landing page satu halaman
   Menu atas + menu ponsel, penanda bagian aktif, galeri masonry dengan
   filter, penampil gambar, dan detail proyek (dialog).
   ========================================================================= */
import { PORTALS, renderCaseStudy, findWork, getProject, profile } from './render.js';
import { isReduced, scrollToEl, pauseScroll } from './animations.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gsap = () => window.gsap;

export function initNavigation({ scene }) {
  const body = document.body;
  const topbar = $('#topbar');
  const menu = $('#menu'); const menuBtn = $('#menu-btn');
  const detail = $('#detail'); const detailScroll = $('#detail-scroll');
  const lightbox = $('#lightbox');
  const announcer = $('#announcer');

  /* ---------------------------------------------------------- tautan # → gulir halus */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    e.preventDefault();
    closeMenu(false);
    if (detail.open) closeDetail();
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

  const navLinks = () => $$('[data-nav]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks().forEach((l) => l.setAttribute('aria-current', String(l.dataset.nav === e.target.id)));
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
  function colCount() {
    const w = gallery.clientWidth;
    return w >= 1100 ? 4 : w >= 720 ? 3 : 2;
  }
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
    if (card) { openWork(card.dataset.work, card); return; }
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

  /* ---------------------------------------------------------- penampil gambar */
  const lb = { items: [], i: 0, title: '', trigger: null };
  const lbImg = $('#lb-img');
  function lbShow(i) {
    lb.i = (i + lb.items.length) % lb.items.length;
    const it = lb.items[lb.i];
    lbImg.classList.add('is-loading');
    lbImg.onload = () => lbImg.classList.remove('is-loading');
    lbImg.src = it.src; lbImg.alt = it.alt;
    $('#lb-title').textContent = lb.title;
    $('#lb-alt').textContent = it.alt;
    const multi = lb.items.length > 1;
    $('#lb-count').textContent = multi ? `Gambar ${lb.i + 1} dari ${lb.items.length}` : '';
    $('#lb-prev').hidden = !multi; $('#lb-next').hidden = !multi;
    if (multi) { const n = new Image(); n.src = lb.items[(lb.i + 1) % lb.items.length].src; }
  }
  function openLightbox(items, i, title, trigger) {
    Object.assign(lb, { items, title, trigger });
    lbShow(i);
    lightbox.showModal(); pauseScroll(true);
    const g = gsap();
    if (g && !isReduced()) g.fromTo(lightbox, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    $('#lb-close').focus({ preventScroll: true });
  }
  lightbox.addEventListener('close', () => { if (!detail.open) pauseScroll(false); lb.trigger?.focus({ preventScroll: true }); });
  $('#lb-close').addEventListener('click', () => lightbox.close());
  $('#lb-prev').addEventListener('click', () => lbShow(lb.i - 1));
  $('#lb-next').addEventListener('click', () => lbShow(lb.i + 1));
  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') lbShow(lb.i - 1);
    if (e.key === 'ArrowRight') lbShow(lb.i + 1);
  });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox || e.target.classList.contains('lightbox__stage')) lightbox.close(); });
  let sx = null;
  lightbox.addEventListener('pointerdown', (e) => { sx = e.clientX; });
  lightbox.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50 && lb.items.length > 1) lbShow(lb.i + (e.clientX < sx ? 1 : -1)); sx = null; });

  function openWork(id, trigger) {
    const w = findWork(id); if (!w) return;
    openLightbox(w.images.map((im) => ({ src: im.lg, alt: im.alt })), 0, w.title, trigger);
  }

  /* ---------------------------------------------------------- detail proyek */
  let current = null; let detailTrigger = null;
  function openDetail(area, id, trigger) {
    const res = renderCaseStudy(area, id);
    if (!res) return;
    current = { area, id };
    if (trigger) detailTrigger = trigger;
    detailScroll.innerHTML = res.html;
    detailScroll.scrollTop = 0;
    if (!detail.open) {
      detail.showModal(); pauseScroll(true);
      const g = gsap();
      if (g && !isReduced()) g.fromTo(detail, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' });
    }
    $('#detail-title', detail)?.focus({ preventScroll: true });
    document.title = `${res.project.title} — Ikrom Muzadi`;
  }
  function closeDetail() {
    if (!detail.open) return;
    detail.close();
  }
  detail.addEventListener('close', () => {
    current = null; pauseScroll(false);
    document.title = 'Ikrom Muzadi — Desainer Kreatif & Developer';
    detailTrigger?.focus({ preventScroll: true });
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-project]');
    if (b) { const [area, id] = b.dataset.project.split(':'); openDetail(area, id, detail.open ? null : b); return; }
    if (e.target.closest('[data-close-detail]')) { closeDetail(); return; }
    const shot = e.target.closest('[data-shot]');
    if (shot && current) {
      const p = getProject(current.area, current.id);
      openLightbox(p.screens.map((s) => ({ src: s.src, alt: s.alt })), Number(shot.dataset.shot), p.title, shot);
    }
  });

  /* tautan langsung lama (#/...) atau #bagian saat halaman dibuka */
  const hash = location.hash.replace(/^#\/?/, '');
  if (hash) {
    const map = { about: 'tentang', design: 'karya', dev: 'web', contact: 'kontak', work: 'karya' };
    const [first] = hash.split('/');
    const el = document.getElementById(map[first] || first);
    if (el) setTimeout(() => scrollToEl(el), 100);
  }
}
