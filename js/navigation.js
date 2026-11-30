/* =========================================================================
   navigation.js — hybrid navigation
   Hash router (#/, #/design, #/uiux/classhub, #/about/skills …) that drives
   both the 3D universe (camera flights, portals) and the HTML layers
   (rooms, case studies, lightbox, menu, breadcrumb).
   ========================================================================= */
import { SECTORS, PORTAL_ORDER, renderCaseStudy, findWork, getProject, profile } from './render.js';
import { activateRoom, deactivateRoom, scrollRoomTo, warpIn, warpOut, fadeCover, isReduced, cursorLabel } from './animations.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gsap = () => window.gsap;
const BASE_TITLE = 'Ikrom Muzadi — Creative Designer & Developer';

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
  let current = null;            // open room id
  let currentProject = null;
  let queue = Promise.resolve();
  let focusIndex = -1;

  /* ---------------------------------------------------------- breadcrumb */
  function setCrumbs(route, projectTitle) {
    const items = ['<li><a href="#/">Universe</a></li>'];
    if (route.room) items.push(`<li><a href="#/${route.room}">${SECTORS[route.room].label}</a></li>`);
    if (projectTitle) items.push(`<li><span>${projectTitle}</span></li>`);
    if (route.section) items.push(`<li><span>${route.section[0].toUpperCase() + route.section.slice(1)}</span></li>`);
    $('#crumbs').innerHTML = items.join('');
    const navKey = route.section === 'skills' || route.section === 'experience' ? route.section
      : ['design', 'uiux', 'dev', 'work'].includes(route.room) ? 'work' : route.room;
    $$('.topnav a').forEach((a) => a.setAttribute('aria-current', String(a.dataset.nav === navKey)));
    document.title = route.room ? `${projectTitle || SECTORS[route.room].label} — Ikrom Muzadi` : BASE_TITLE;
  }

  /* ---------------------------------------------------------- rooms */
  function showRoom(id) {
    const el = rooms[id];
    Object.values(rooms).forEach((r) => { if (r !== el) r.classList.remove('is-open'); });
    el.classList.add('is-open');
    el.querySelector('[data-scroll]').scrollTop = 0;
    current = id; setMode('room');
    activateRoom(el, {
      onScroll: (y, h) => scene?.setRoomScroll(Math.min(y / h, 1.6), y > h + 360),
    });
    const title = el.querySelector(`#room-${id}-title`);
    title?.focus({ preventScroll: true });
    announcer.textContent = `Entered ${SECTORS[id].label}`;
  }

  function hideRoom() {
    if (!current) return;
    deactivateRoom();
    const el = rooms[current];
    const g = gsap();
    if (g && !isReduced()) {
      g.to(el, { opacity: 0, duration: 0.45, ease: 'power2.in', onComplete: () => { el.classList.remove('is-open'); g.set(el, { opacity: 1 }); } });
    } else el.classList.remove('is-open');
    current = null;
  }

  async function travelTo(id) {
    const from = current;
    const reduced = isReduced();
    if (!from && scene && !reduced) {
      // hub → room: camera flies into the portal, then a warp covers the cut
      const pos = scene.screenPosition(id);
      const flight = scene.enter(id);
      await new Promise((r) => setTimeout(r, 650));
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
    const label = $(`.portal-label[data-portal="${was}"]`);
    label?.focus({ preventScroll: true });
    announcer.textContent = 'Back in the Main Universe';
  }

  /* ---------------------------------------------------------- case study dialog */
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
      if (g && !isReduced()) {
        g.fromTo(detail, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' });
      }
    }
    animateDetail();
    $('#detail-title', detail)?.focus({ preventScroll: true });
    setCrumbs({ room: area }, res.project.title.split(' — ')[0]);
  }

  function animateDetail() {
    const g = gsap(); if (!g || isReduced()) return;
    g.fromTo($$('.cs-hero__title .w > span', detail), { yPercent: 115 }, { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.06, delay: 0.35 });
    g.fromTo($$('[data-cs]', detail), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.07, delay: 0.55 });
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { g.fromTo(e.target, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }); io.unobserve(e.target); }
    }), { root: detailScroll, threshold: 0.08 });
    $$('.cs-section', detail).forEach((s) => { s.style.opacity = 0; io.observe(s); });
  }

  function closeDetail(instant) {
    if (!detail.open) return;
    currentProject = null;
    const g = gsap();
    if (g && !isReduced() && !instant) {
      g.to(detail, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'expo.inOut', onComplete: () => { detail.close(); g.set(detail, { clipPath: 'none' }); } });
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

  /* ---------------------------------------------------------- lightbox */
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
    $('#lb-count').textContent = `${String(lb.i + 1).padStart(2, '0')} / ${String(lb.items.length).padStart(2, '0')}`;
    const multi = lb.items.length > 1;
    $('#lb-prev').hidden = !multi; $('#lb-next').hidden = !multi;
    // preload neighbour
    if (multi) { const n = new Image(); n.src = lb.items[(lb.i + 1) % lb.items.length].src; }
  }
  function openLightbox(items, i, title, trigger) {
    Object.assign(lb, { items, title, trigger });
    lbShow(i);
    lightbox.showModal();
    const g = gsap();
    if (g && !isReduced()) g.fromTo(lightbox, { opacity: 0 }, { opacity: 1, duration: 0.4 });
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

  /* ---------------------------------------------------------- gallery + work index */
  const gallery = $('#gallery');
  $('#room-design').addEventListener('click', (e) => {
    const card = e.target.closest('[data-work]');
    if (card) { openWork(card.dataset.work, card); return; }
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    const f = chip.dataset.filter;
    $$('[data-filter]').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    const cards = $$('.work-card', gallery);
    let shown = 0;
    cards.forEach((c) => { const on = f === 'all' || c.dataset.category === f; c.hidden = !on; if (on) shown++; });
    $('.gallery__empty', gallery).hidden = shown > 0;
    if (shown === 0) $('.gallery__empty b', gallery).textContent = `${f} — work coming soon`;
    const g = gsap();
    if (g && !isReduced()) g.fromTo(cards.filter((c) => !c.hidden), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.04 });
    cards.forEach((c) => { c.querySelector('[data-reveal-img]')?.classList.add('is-in'); c.querySelector('[data-reveal]')?.classList.add('is-in'); });
    window.ScrollTrigger?.refresh();
  });
  // fade images in when loaded
  document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') e.target.classList.add('is-loaded'); }, true);
  $$('.work-card img').forEach((img) => { if (img.complete) img.classList.add('is-loaded'); });

  const workRoom = $('#room-work');
  const preview = document.createElement('div'); preview.className = 'work-preview'; preview.innerHTML = '<img alt="">';
  document.body.appendChild(preview);
  workRoom.addEventListener('click', (e) => {
    const row = e.target.closest('[data-open-work]');
    if (row) { e.preventDefault(); openWork(row.dataset.openWork, row); }
  });
  workRoom.addEventListener('pointermove', (e) => {
    const row = e.target.closest('[data-preview]');
    const src = row?.dataset.preview;
    if (!src || isReduced()) { preview.classList.remove('is-visible'); return; }
    const img = preview.firstChild; if (!img.src.endsWith(src)) img.src = src;
    preview.style.left = `${e.clientX + 170}px`; preview.style.top = `${e.clientY}px`;
    preview.classList.add('is-visible');
  });
  workRoom.addEventListener('pointerleave', () => preview.classList.remove('is-visible'));

  /* ---------------------------------------------------------- menu */
  function openMenu() {
    menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.querySelector('.menu-btn__label').textContent = 'Close';
    body.classList.add('menu-open');
    const g = gsap();
    if (g && !isReduced()) {
      g.fromTo(menu.querySelector('.menu__bg'), { opacity: 0 }, { opacity: 1, duration: 0.5 });
      g.fromTo($$('.menu__list > li', menu), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', stagger: 0.06, delay: 0.1 });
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
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(false); });
  $('#menu-contact').innerHTML = `<a href="mailto:${profile.email}">${profile.email}</a>`;

  /* ---------------------------------------------------------- hub HUD */
  const panel = { idx: $('#hub-index'), name: $('#hub-name'), desc: $('#hub-desc'), enter: $('#hub-enter') };
  function setPanel(id) {
    $$('.portal-label').forEach((l) => l.classList.toggle('is-active', l.dataset.portal === id));
    $$('[data-map]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.map === id)));
    if (!id) {
      panel.idx.textContent = '00 / 05'; panel.name.textContent = 'Main Universe';
      panel.desc.textContent = 'Five sectors, one universe. Drag to look around, scroll to travel between sectors, click a portal to enter.';
      panel.enter.textContent = 'View all work'; panel.enter.href = '#/work';
      return;
    }
    const s = SECTORS[id];
    panel.idx.textContent = `${s.num} / 05`; panel.name.textContent = s.label;
    panel.desc.textContent = s.desc; panel.enter.textContent = `Enter ${s.name}`; panel.enter.href = `#/${id}`;
    const g = gsap();
    if (g && !isReduced()) g.fromTo([panel.name, panel.desc], { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.05, overwrite: true });
  }
  function focusSector(i) {
    focusIndex = i;
    const id = i >= 0 ? PORTAL_ORDER[i] : null;
    scene?.focus(id); setPanel(id);
  }

  $('#portal-labels').addEventListener('pointerenter', (e) => {
    const l = e.target.closest?.('[data-portal]'); if (l) { scene?.hover(l.dataset.portal); setPanel(l.dataset.portal); }
  }, true);
  $('#portal-labels').addEventListener('pointerleave', (e) => {
    if (e.target.closest?.('[data-portal]')) { scene?.hover(null); setPanel(focusIndex >= 0 ? PORTAL_ORDER[focusIndex] : null); }
  }, true);
  $('#portal-labels').addEventListener('focusin', (e) => { const l = e.target.closest('[data-portal]'); if (l) focusSector(PORTAL_ORDER.indexOf(l.dataset.portal)); });
  $('#hub-map').addEventListener('click', (e) => { const b = e.target.closest('[data-map]'); if (b) focusSector(PORTAL_ORDER.indexOf(b.dataset.map)); });

  if (scene) {
    scene.on('hover', (id) => {
      if (body.dataset.mode !== 'hub') return;
      setPanel(id || (focusIndex >= 0 ? PORTAL_ORDER[focusIndex] : null));
      cursorLabel(id ? 'Enter' : null);
    });
    scene.on('select', (id) => { location.hash = `#/${id}`; });
  }

  let wheelLock = 0;
  window.addEventListener('wheel', (e) => {
    if (body.dataset.mode !== 'hub' || !menu.hidden || Math.abs(e.deltaY) < 8) return;
    const now = performance.now(); if (now < wheelLock) return;
    wheelLock = now + (isReduced() ? 350 : 950);
    const dir = e.deltaY > 0 ? 1 : -1;
    let n = focusIndex + dir;
    if (n >= PORTAL_ORDER.length) n = -1; else if (n < -1) n = PORTAL_ORDER.length - 1;
    focusSector(n);
  }, { passive: true });

  /* ---------------------------------------------------------- keyboard */
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented) return;
    if (e.key === 'Escape') {
      if (!menu.hidden) { closeMenu(); return; }
      if (!detail.open && !lightbox.open && current) { location.hash = '#/'; }
      return;
    }
    if (body.dataset.mode !== 'hub' || !menu.hidden) return;
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); const n = (focusIndex + 1) % PORTAL_ORDER.length; $(`.portal-label[data-portal="${PORTAL_ORDER[n]}"]`).focus(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); const n = (focusIndex - 1 + PORTAL_ORDER.length) % PORTAL_ORDER.length; $(`.portal-label[data-portal="${PORTAL_ORDER[n]}"]`).focus(); }
  });

  /* ---------------------------------------------------------- router */
  async function apply(route) {
    closeMenu(false);
    if (lightbox.open) lightbox.close();
    if (!route.room) {
      setCrumbs(route);
      await backToHub();
      return;
    }
    if (current !== route.room) await travelTo(route.room);
    if (route.project) openDetail(route.room, route.project);
    else {
      closeDetail();
      setCrumbs(route);
      if (route.section) {
        const target = rooms[route.room].querySelector(`#${CSS.escape(route.section)}`);
        if (target) {
          setTimeout(() => {
            scrollRoomTo(rooms[route.room], target);
            target.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });
          }, isReduced() ? 0 : 250);
        }
      } else if (current === route.room) {
        rooms[route.room].querySelector(`#room-${route.room}-title`)?.focus({ preventScroll: true });
      }
    }
  }

  function go() {
    const route = parseRoute();
    queue = queue.then(() => apply(route)).catch((err) => console.error(err));
  }

  window.addEventListener('hashchange', go);

  return {
    start: go,
    setPanel,
    get current() { return current; },
  };
}
