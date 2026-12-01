/* =========================================================================
   project-page.js — halaman detail proyek (proyek.html?id=<id>)
   Semua isi diambil dari js/projects.js.
   ========================================================================= */
import { uiuxProjects, devProjects, shotsOf, findProject } from './projects.js';
import { icon, esc, status, tags, toolChips } from './render.js';
import { initReveal, initSmoothScroll, scrollToEl } from './animations.js';
import { initLightbox, LIGHTBOX_HTML } from './lightbox.js';
import { initParallax, initBackToTop } from './extras.js';

const $ = (s, r = document) => r.querySelector(s);
const AREA = {
  uiux: { label: 'Desain UI/UX', back: 'index.html#uiux' },
  dev: { label: 'Website & Program', back: 'index.html#web' },
};

/* ------------------------------------------------------------ potongan tampilan */
function frame(item, index, title) {
  const alt = `${title} — ${item.caption}`;
  const img = `<img src="${item.src}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  if (item.device === 'mobile') {
    return `<figure class="pj-shot pj-shot--mobile"><button type="button" class="pj-phone" data-shot="${index}" aria-label="Perbesar: ${esc(item.caption)}">${img}</button><figcaption>${esc(item.caption)}</figcaption></figure>`;
  }
  if (item.device === 'wide') {
    return `<figure class="pj-shot pj-shot--wide"><button type="button" class="pj-plain" data-shot="${index}" aria-label="Perbesar: ${esc(item.caption)}">${img}</button><figcaption>${esc(item.caption)}</figcaption></figure>`;
  }
  return `<figure class="pj-shot pj-shot--desktop"><button type="button" class="pj-browser" data-shot="${index}" aria-label="Perbesar: ${esc(item.caption)}"><span class="pj-browser__bar"><i></i><i></i><i></i></span>${img}</button><figcaption>${esc(item.caption)}</figcaption></figure>`;
}

function cover(p) {
  const shots = shotsOf(p);
  const desk = shots.findIndex((s) => s.device === 'desktop');
  if (desk >= 0) return `<div class="pj-cover">${frame(shots[desk], desk, p.title)}</div>`;
  const mob = shots.map((s, i) => [s, i]).filter(([s]) => s.device === 'mobile').slice(0, 3);
  if (mob.length) return `<div class="pj-cover pj-cover--phones">${mob.map(([s, i]) => `<button type="button" class="pj-phone" data-shot="${i}" aria-label="Perbesar: ${esc(s.caption)}"><img src="${s.src}" alt="${esc(p.title)} — ${esc(s.caption)}" loading="eager"></button>`).join('')}</div>`;
  const w = shots.findIndex((s) => s.device === 'wide');
  return w >= 0 ? `<div class="pj-cover">${frame(shots[w], w, p.title)}</div>` : '';
}

function projectCard(entry, label) {
  if (!entry) return '';
  const { project: p } = entry;
  const shots = shotsOf(p);
  const c = shots.find((s) => s.device === 'desktop') || shots.find((s) => s.device === 'mobile') || shots[0];
  return `<a class="pj-next" href="proyek.html?id=${p.id}">
    <span class="pj-next__img ${c && c.device === 'mobile' ? 'pj-next__img--phone' : ''}">${c ? `<img src="${c.src}" alt="" loading="lazy">` : ''}</span>
    <span class="pj-next__text"><small>${esc(label)}</small><b>${esc(p.title)}</b><span>${esc(p.kicker)}</span></span>
    ${icon('arrow-right', 'pj-next__go')}
  </a>`;
}

function render(area, p) {
  const shots = shotsOf(p);
  let counter = 0;
  const groups = (p.gallery || []).map((g, gi) => {
    const html = g.items.map((it) => frame(it, counter++, p.title)).join('');
    const kind = g.items.every((it) => it.device === 'mobile') ? 'phones' : g.items.length > 1 && g.items.every((it) => it.device === 'desktop') ? 'desktops' : 'mixed';
    return `
    <section class="pj-sec pj-group" data-reveal>
      <div class="pj-group__head">
        <span class="pj-num">${String(gi + 1).padStart(2, '0')}</span>
        <div><h2>${esc(g.title)}</h2>${g.text ? `<p>${esc(g.text)}</p>` : ''}</div>
      </div>
      <div class="pj-shots pj-shots--${kind}">${html}</div>
    </section>`;
  }).join('');

  const meta = [
    status(p.status) && `<div class="pj-meta__item"><dt>Status</dt><dd>${status(p.status)}</dd></div>`,
    p.role && `<div class="pj-meta__item"><dt>Peran saya</dt><dd>${esc(p.role)}</dd></div>`,
    p.platform && `<div class="pj-meta__item"><dt>Platform</dt><dd>${esc(p.platform)}</dd></div>`,
    `<div class="pj-meta__item"><dt>Gambar</dt><dd>${shots.length} tangkapan layar</dd></div>`,
  ].filter(Boolean).join('');

  const all = [...uiuxProjects.filter((x) => !x.hidden), ...devProjects.filter((x) => !x.hidden)];
  const k = all.findIndex((x) => x.id === p.id);
  const next = findProject(all[(k + 1) % all.length].id);
  const prev = findProject(all[(k - 1 + all.length) % all.length].id);
  const related = p.related ? findProject(p.related) : null;

  return `
  <article class="pj">
    <header class="pj-hero wrap">
      <nav class="pj-crumbs" aria-label="Lokasi">
        <a href="index.html">Portofolio</a><span>/</span><a href="${AREA[area].back}">${esc(AREA[area].label)}</a><span>/</span><b>${esc(p.title)}</b>
      </nav>
      <p class="pj-kicker">${esc(p.kicker)}</p>
      <h1 class="pj-title" id="pj-title" tabindex="-1">${esc(p.title)}</h1>
      <p class="pj-summary">${esc(p.summary)}</p>
      <dl class="pj-meta">${meta}</dl>
      <div class="pj-tech">
        <span class="pj-tech__label">${area === 'uiux' ? 'Tools yang dipakai' : 'Teknologi yang dipakai'}</span>
        ${area === 'uiux' ? toolChips(p.tools) : tags(p.tech)}
      </div>
      <div class="pj-actions">
        ${shots.length ? `<a class="btn btn--primary" href="#pj-gallery">${icon('image')} Lihat semua gambar</a>` : ''}
        ${p.link ? `<a class="btn btn--ghost" href="${esc(p.link)}" target="_blank" rel="noopener">Kunjungi situs ${icon('external-link')}</a>` : ''}
        ${p.repo ? `<a class="btn btn--ghost" href="${esc(p.repo)}" target="_blank" rel="noopener">Repository ${icon('external-link')}</a>` : ''}
        ${p.prototype ? `<a class="btn btn--ghost" href="${esc(p.prototype)}" target="_blank" rel="noopener">Prototipe Figma ${icon('external-link')}</a>` : ''}
      </div>
    </header>

    <div class="wrap">${cover(p)}</div>

    <div class="wrap pj-body">
      ${p.goal || p.note ? `
      <section class="pj-sec pj-intro" data-reveal>
        ${p.goal ? `<div class="pj-callout"><span class="pj-callout__ico">${icon('target')}</span><div><h2>Tujuan proyek</h2><p>${esc(p.goal)}</p></div></div>` : ''}
        ${p.note ? `<div class="pj-callout pj-callout--note"><span class="pj-callout__ico">${icon('info')}</span><div><h2>Catatan</h2><p>${esc(p.note)}</p></div></div>` : ''}
      </section>` : ''}

      ${p.features ? `
      <section class="pj-sec" data-reveal>
        <h2 class="pj-h2">${icon('layers')} Fitur utama</h2>
        <ul class="pj-features">${p.features.map((f) => `<li><span class="pj-features__ico">${icon(f.icon)}</span><b>${esc(f.name)}</b><p>${esc(f.text)}</p></li>`).join('')}</ul>
      </section>` : ''}

      ${Array.isArray(p.userFlow) ? `
      <section class="pj-sec" data-reveal>
        <h2 class="pj-h2">${icon('arrow-right')} Alur pengguna</h2>
        <ol class="pj-flow">${p.userFlow.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      </section>` : ''}

      ${groups ? `<div id="pj-gallery" class="pj-gallery">
        <h2 class="pj-h2 pj-h2--big" data-reveal>${icon('image')} Tampilan proyek</h2>
        <p class="pj-hint" data-reveal>${icon('mouse-pointer-click')} Klik gambar mana pun untuk memperbesar, lalu pakai tombol panah untuk melihat gambar lainnya.</p>
        ${groups}
      </div>` : ''}

      ${related ? `<section class="pj-sec" data-reveal><h2 class="pj-h2">${icon('arrow-right')} Lihat juga</h2>${projectCard(related, related.area === 'uiux' ? 'Studi kasus desain UI/UX' : 'Versi kodenya')}</section>` : ''}

      <nav class="pj-sec pj-pager" aria-label="Proyek lain" data-reveal>
        ${all.length > 1 ? projectCard(prev, 'Proyek sebelumnya') + projectCard(next, 'Proyek berikutnya') : ''}
      </nav>

      <footer class="pj-foot">
        <a class="btn btn--ghost" href="${AREA[area].back}">${icon('arrow-left')} Kembali ke portofolio</a>
        <a class="btn btn--primary" href="index.html#kontak">${icon('message-circle')} Tertarik? Hubungi saya</a>
      </footer>
    </div>
  </article>
  ${LIGHTBOX_HTML}`;
}

function notFound() {
  return `<section class="pj-404 wrap"><h1 class="pj-title">Proyek tidak ditemukan</h1><p class="pj-summary">Proyek yang Anda cari tidak ada atau sudah dipindahkan.</p><a class="btn btn--primary" href="index.html#web">${icon('arrow-left')} Kembali ke portofolio</a></section>`;
}

/* ------------------------------------------------------------ boot */
const id = new URLSearchParams(location.search).get('id');
const found = id ? findProject(id) : null;
const main = $('#project');
document.querySelectorAll('[data-ico]').forEach((el) => { el.innerHTML = icon(el.dataset.ico); });

if (!found) {
  main.innerHTML = notFound();
} else {
  const { area, project: p } = found;
  document.title = `${p.title} — Ikrom Muzadi`;
  $('meta[name="description"]').setAttribute('content', p.summary);
  $('#back-link').href = AREA[area].back;
  main.innerHTML = render(area, p);

  const lightbox = initLightbox();
  const shots = shotsOf(p);
  main.addEventListener('click', (e) => {
    const b = e.target.closest('[data-shot]');
    if (b) lightbox.open(shots.map((s) => ({ src: s.src, alt: s.caption })), Number(b.dataset.shot), p.title, b);
    const a = e.target.closest('a[href="#pj-gallery"]');
    if (a) { e.preventDefault(); scrollToEl($('#pj-gallery')); }
  });
  document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') e.target.classList.add('is-loaded'); }, true);
}

initParallax();
initBackToTop();

window.addEventListener('load', () => {
  initSmoothScroll();
  initReveal(main);
  const g = window.gsap;
  if (g && document.documentElement.dataset.motion !== 'reduced') {
    g.fromTo('.pj-hero > *', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.06 });
    g.fromTo('.pj-cover', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.25 });
  }
});
