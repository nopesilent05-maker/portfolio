/* =========================================================================
   navigation.js — navigasi hybrid
   Router hash (#/, #/design, #/uiux/classhub, #/about/skills …) yang
   menggerakkan semesta 3D (kamera, portal) sekaligus lapisan HTML
   (halaman, detail proyek, penampil gambar, menu, nama halaman).
   ========================================================================= */
import { SECTORS, PORTAL_ORDER, renderCaseStudy, findWork, getProject, profile } from './render.js';
import { activateRoom, deactivateRoom, scrollRoomTo, warpIn, warpOut, fadeCover, isReduced, cursorLabel } from './animations.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gsap = () => window.gsap;
const BASE_TITLE = 'Ikrom Muzadi — Desainer Kreatif & Developer';
const SECTION_NAMES = { profil: 'Profil', skills: 'Keahlian', experience: 'Pengalaman' };

export function parseRoute(hash = location.hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const room = parts[0] && SECTORS[parts[0]] ? parts[0] : null;
  const sub = parts[1] || null;
  if (!room) return { room: null };
  if (room === 'about' && sub) return { room, section: sub };
  if ((room === 'uiux' || room === 'dev') && sub) return { room, project: sub };
  return { room };
}

export function initNavigation({ scene, setMode }) {
  const body = document.body;
  const rooms = Object.fromEntries($$('.room').map((r) => [r.dataset.room, r]));
  const detail = $('#detail'); const detailScroll = $('#detail-scroll');
  const lightbox = $('#lightbox');
  const menu = $('#menu'); const menuBtn = $('#menu-btn');
  const announcer = $('#announcer');
  const pageName = $('#page-name');
  let current = null;            // halaman yang sedang terbuka
  let currentProject = null;
  let queue = Promise.resolve();

  /* ---------------------------------------------------------- nama halaman */
  function setPage(route, projectTitle) {
    const parts = [];
    if (route.room) parts.push(SECTORS[route.room].label);
    if (projectTitle) parts.push(projectTitle);
    else if (route.section && SECTION_NAMES[route.section]) parts.push(SECTION_NAMES[route.section]);
    pageName.textContent = parts.join(' · ');
    const navKey = route.section === 'skills' || route.section === 'experience' ? route.section
      : ['design', 'uiux', 'dev', 'work'].includes(route.room) ? 'work' : route.room;
    $$('.topnav a').forEach((a) => a.setAttribute('aria-current', String(a.dataset.nav === navKey)));
    document.title = route.room ? `${projectTitle || SECTORS[route.room].label} — Ikrom Muzadi` : BASE_TITLE;
  }

  /* ---------------------------------------------------------- halaman */
  function showRoom(id) {
    const el = rooms[id];
    Object.values(rooms).forEach((r) => { if (r !== el) r.classList.remove('is-open'); });
    el.classList.add('is-open');
    el.querySelector('[data-scroll]').scrollTop = 0;
    current = id; setMode('room');
    activateRoom(el, {
      onScroll: (y, h) => {
        scene?.setRoomScroll(Math.min(y / h, 1.6), y > h + 360);
        el.classList.toggle('is-scrolled', y > 40);
      },
    });
    el.querySelector(`#room-${id}-title`)?.focus({ preventScroll: true });
    announcer.textContent = `Membuka halaman ${SECTORS[id].label}`;
  }

  function hideRoom() {
    if (!current) return;
    deactivateRoom();
    const el = rooms[current];
    const g = gsap();
    if (g && !isReduced()) {
      g.to(el, { opacity: 0, duration: 0.4, ease: 'power2.in', onComplete: () => { el.classList.remove('is-open'); g.set(el, { opacity: 1 }); } });
    } else el.classList.remove('is-open');
    current = null;
  }

  async function travelTo(id) {
    const from = current;
    if (!from && scene && !isReduced() && PORTAL_ORDER.includes(id)) {
      // dari beranda: kamera terbang masuk ke objek, lalu layar berganti
      const pos = scene.screenPosition(id);
      const flight = scene.enter(id);
      await new Promise((r) => setTimeout(r, 500));
      await warpIn({ ...pos, label: SECTORS[id].label });
      await flight;
      showRoom(id);
      await warpOut();
    } else {
      await fadeCover(true);
      if (from) { deactivateRoom(); rooms[from].classList.remove('is-open'); current = null; }
      if (scene) { if (scene.mode === 'welcome' || scene.mode === 'intro') scene.skipIntro(); scene.park(id); }
      showRoom(id);
      await fadeCover(false);
    }
  }

  async function backToHub() {
    closeDetail(true);
    if (scene && (scene.mode === 'welcome' || scene.mode === 'intro')) scene.skipIntro();
    if (!current) { setMode('hub'); return; }
    const was = current;
    hideRoom();
    setMode('hub');
    if (scene) await scene.exitToHub();
    $(`.dock-card[data-dock="${was}"]`)?.focus({ preventScroll: true });
    announcer.textContent = 'Kembali ke Beranda';
  }

  /* ---------------------------------------------------------- detail proyek */
  function openDetail(area, id) {
    const res = renderCaseStudy(area, id);
    if (!res) { location.replace(`#/${area}`); return; }
    currentProject = { area, id };
    detailScroll.innerHTML = res.html;
    $('#detail-crumb').textContent = res.crumb;
    detailScroll.scrollTop = 0;
    if (!detail.open) {
      detail.showModal();
      const g = gsap();
      if (g && !isReduced()) g.fromTo(detail, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.inOut' });
    }
    animateDetail();
    $('#detail-title', detail)?.focus({ preventScroll: true });
    setPage({ room: area }, res.project.title.split(' — ')[0]);
  }

  function animateDetail() {
    const g = gsap(); if (!g || isReduced()) return;
    g.fromTo($$('.cs-hero__title .w > span', detail), { yPercent: 115 }, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06, delay: 0.3 });
    g.fromTo($$('[data-cs]', detail), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.07, delay: 0.45 });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { g.fromTo(e.target, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }); io.unobserve(e.target); }
    }), { root: detailScroll, threshold: 0.05 });
    $$('.cs-section', detail).forEach((s) => { s.style.opacity = 0; io.observe(s); });
  }

  function closeDetail(instant) {
    if (!detail.open) return;
    currentProject = null;
    const g = gsap();
    if (g && !isReduced() && !instant) {
      g.to(detail, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'expo.inOut', onComplete: () => { detail.close(); g.set(detail, { clipPath: 'none' }); } });
    } else detail.close();
  }

  detail.addEventListener('cancel', (e) => { e.preventDefault(); location.hash = `#/${currentProject?.area || current || ''}`; });
  detail.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-detail]')) { location.hash = `#/${currentProject?.area || current || ''}`; return; }
    const shot = e.target.closest('[data-shot]');
    if (shot && currentProject) {
      const p = getProject(currentProject.area, currentProject.id);
      openLightbox(p.screens.map((s) => ({ src: s.src, alt: s.alt })), Number(shot.dataset.shot), p.title, shot);
    }
  });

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
    lightbox.showModal();
    const g = gsap();
    if (g && !isReduced()) g.fromTo(lightbox, { opacity: 0 }, { opacity: 1, duration: 0.35 });
    $('#lb-close').focus({ preventScroll: true });
  }
  lightbox.addEventListener('close', () => lb.trigger?.focus({ preventScroll: true }));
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

  /* ---------------------------------------------------------- galeri + semua karya */
  const gallery = $('#gallery');
  $('#room-design').addEventListener('click', (e) => {
    const card = e.target.closest('[data-work]');
    if (card) { openWork(card.dataset.work, card); return; }
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    const f = chip.dataset.filter;
    $$('[data-filter]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    const cards = $$('.work-card', gallery);
    cards.forEach((c) => { c.hidden = !(f === 'all' || c.dataset.category === f); });
    const shown = cards.filter((c) => !c.hidden);
    shown.forEach((c) => { c.querySelector('[data-reveal-img]')?.classList.add('is-in'); c.querySelector('[data-reveal]')?.classList.add('is-in'); });
    const g = gsap();
    if (g && !isReduced()) g.fromTo(shown, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.04 });
    announcer.textContent = `${shown.length} karya ditampilkan`;
    window.ScrollTrigger?.refresh();
  });
  document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') e.target.classList.add('is-loaded'); }, true);
  $$('.work-card img').forEach((img) => { if (img.complete) img.classList.add('is-loaded'); });

  $('#room-work').addEventListener('click', (e) => {
    const row = e.target.closest('[data-open-work]');
    if (row) { e.preventDefault(); openWork(row.dataset.openWork, row); }
  });

  /* ---------------------------------------------------------- menu */
  function openMenu() {
    menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.querySelector('.menu-btn__label').textContent = 'Tutup';
    body.classList.add('menu-open');
    const g = gsap();
    if (g && !isReduced()) {
      g.fromTo(menu.querySelector('.menu__bg'), { opacity: 0 }, { opacity: 1, duration: 0.4 });
      g.fromTo($$('.menu__list > li', menu), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.05, delay: 0.05 });
    }
    menu.querySelector('a')?.focus({ preventScroll: true });
  }
  function closeMenu(returnFocus = true) {
    if (menu.hidden) return;
    menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.querySelector('.menu-btn__label').textContent = 'Menu';
    body.classList.remove('menu-open');
    if (returnFocus) menuBtn.focus({ preventScroll: true });
  }
  menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    closeMenu(false);
    if (a.getAttribute('href') === location.hash) go(); // klik halaman yang sama tetap menutup menu
  });
  $('#menu-contact').innerHTML = `<a href="mailto:${profile.email}">${profile.email}</a> · <a href="https://wa.me/${profile.whatsapp}" target="_blank" rel="noopener">WhatsApp ${profile.whatsappDisplay}</a>`;

  /* ---------------------------------------------------------- beranda: dock + label portal */
  function highlight(id) {
    $$('.dock-card').forEach((c) => c.classList.toggle('is-active', c.dataset.dock === id));
    $$('.portal-label').forEach((l) => l.classList.toggle('is-active', l.dataset.portal === id));
    scene?.hover(id);
  }
  const dockEl = $('#dock');
  dockEl.addEventListener('pointerover', (e) => { const c = e.target.closest('[data-dock]'); if (c) highlight(c.dataset.dock); });
  dockEl.addEventListener('pointerleave', () => highlight(null));
  dockEl.addEventListener('focusin', (e) => { const c = e.target.closest('[data-dock]'); if (c) highlight(c.dataset.dock); });
  dockEl.addEventListener('focusout', () => highlight(null));
  $('#portal-labels').addEventListener('pointerover', (e) => { const l = e.target.closest('[data-portal]'); if (l) highlight(l.dataset.portal); });
  $('#portal-labels').addEventListener('pointerout', (e) => { if (e.target.closest('[data-portal]')) highlight(null); });

  if (scene) {
    scene.on('hover', (id) => {
      if (body.dataset.mode !== 'hub') return;
      $$('.dock-card').forEach((c) => c.classList.toggle('is-active', c.dataset.dock === id));
      $$('.portal-label').forEach((l) => l.classList.toggle('is-active', l.dataset.portal === id));
      cursorLabel(id ? 'Masuk' : null);
    });
    scene.on('select', (id) => { location.hash = `#/${id}`; });
  }

  /* ---------------------------------------------------------- keyboard */
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented) return;
    if (e.key === 'Escape') {
      if (!menu.hidden) { closeMenu(); return; }
      if (!detail.open && !lightbox.open && current) location.hash = '#/';
      return;
    }
    if (body.dataset.mode !== 'hub' || !menu.hidden) return;
    const cards = $$('.dock-card');
    const i = cards.indexOf(document.activeElement);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); cards[(i + 1) % cards.length].focus(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); cards[(i - 1 + cards.length) % cards.length].focus(); }
  });

  /* ---------------------------------------------------------- router */
  async function apply(route) {
    closeMenu(false);
    if (lightbox.open) lightbox.close();
    if (!route.room) {
      setPage(route);
      await backToHub();
      return;
    }
    if (current !== route.room) await travelTo(route.room);
    if (route.project) openDetail(route.room, route.project);
    else {
      closeDetail();
      setPage(route);
      if (route.section) {
        const target = rooms[route.room].querySelector(`#${CSS.escape(route.section)}`);
        if (target) {
          setTimeout(() => {
            scrollRoomTo(rooms[route.room], target);
            target.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });
          }, isReduced() ? 0 : 250);
        }
      }
    }
  }

  function go() {
    const route = parseRoute();
    queue = queue.then(() => apply(route)).catch((err) => console.error(err));
  }

  window.addEventListener('hashchange', go);

  return { start: go, highlight, get current() { return current; } };
}
