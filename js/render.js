/* =========================================================================
   render.js — membangun seluruh landing page dan detail proyek dari projects.js
   ========================================================================= */
import {
  profile, skills, tools, timeline, certificates, designCategories, designWorks,
  uiuxProjects, devProjects, STATUS,
} from './projects.js';
import { icon } from './icons.js';

/* Bagian halaman (urutan = urutan di menu). `portal` = objek 3D di hero. */
export const SECTIONS = [
  { id: 'tentang', label: 'Tentang', icon: 'user-round', portal: 'about' },
  { id: 'keahlian', label: 'Keahlian', icon: 'wrench' },
  { id: 'karya', label: 'Karya Desain', icon: 'palette', portal: 'design' },
  { id: 'uiux', label: 'UI/UX', icon: 'smartphone', portal: 'uiux' },
  { id: 'web', label: 'Website', icon: 'code-xml', portal: 'dev' },
  { id: 'pengalaman', label: 'Pengalaman', icon: 'briefcase' },
  { id: 'kontak', label: 'Kontak', icon: 'mail', portal: 'contact' },
];
export const PORTALS = {
  design: { label: 'Karya Desain', icon: 'palette', target: 'karya' },
  uiux: { label: 'Desain UI/UX', icon: 'smartphone', target: 'uiux' },
  dev: { label: 'Website & Program', icon: 'code-xml', target: 'web' },
  about: { label: 'Tentang Saya', icon: 'user-round', target: 'tentang' },
  contact: { label: 'Kontak', icon: 'mail', target: 'kontak' },
};

/* ------------------------------------------------------------ helpers */
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const status = (key) => { const s = STATUS[key]; return s ? `<span class="status" data-tone="${s.tone}">${esc(s.label)}</span>` : ''; };
const tags = (list = []) => `<ul class="tags">${list.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>`;
const toolIcon = (key, cls = '') => {
  const t = tools[key]; if (!t) return '';
  return t.file
    ? `<span class="tool-ico ${cls}"><img src="assets/icons/tools/${t.file}.svg" alt="" width="24" height="24" loading="lazy"></span>`
    : `<span class="tool-ico tool-ico--glyph ${cls}">${icon(t.icon || 'wrench')}</span>`;
};
const toolChips = (keys = []) => `<ul class="tool-chips">${keys.map((k) => tools[k] ? `<li>${toolIcon(k, 'tool-ico--sm')}<span>${esc(tools[k].name)}</span></li>` : '').join('')}</ul>`;
const mailto = (subject) => `mailto:${profile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
const waLink = (text) => `https://wa.me/${profile.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
const shown = (list) => list.filter((p) => !p.hidden);
const head = (eyebrowIcon, eyebrow, title, lede) => `
  <div class="sec-head" data-reveal>
    <p class="eyebrow"><span class="eyebrow__ico">${icon(eyebrowIcon)}</span>${esc(eyebrow)}</p>
    <h2 class="sec-title">${title}</h2>
    ${lede ? `<p class="sec-lede">${lede}</p>` : ''}
  </div>`;

/* ------------------------------------------------------------ hero */
function hero() {
  const nDesign = designWorks.length;
  const nApps = shown(uiuxProjects).length + shown(devProjects).length;
  return `
  <section class="hero" id="beranda" aria-labelledby="hero-name">
    <canvas id="universe" class="universe" aria-hidden="true"></canvas>
    <div class="portal-labels" id="portal-labels" aria-hidden="true">${Object.entries(PORTALS).map(([id, p]) => `<a class="portal-label" href="#${p.target}" data-portal="${id}" tabindex="-1"><span class="portal-label__ico">${icon(p.icon)}</span><span>${esc(p.label)}</span></a>`).join('')}</div>
    <div class="hero__inner">
      <p class="hero__hello" data-intro>Halo, saya 👋</p>
      <h1 class="hero__name" id="hero-name"><span class="line"><span data-intro-line>Ikrom</span></span><span class="line"><span data-intro-line>Muzadi</span></span></h1>
      <p class="hero__role" data-intro>${esc(profile.roleId)}</p>
      <p class="hero__tagline" data-intro>${esc(profile.tagline)} Saya mengerjakan desain grafis, desain UI/UX, dan website.</p>
      <div class="hero__actions" data-intro>
        <a class="btn btn--primary btn--lg" href="#karya">${icon('palette')} Lihat Karya</a>
        <a class="btn btn--ghost btn--lg" href="#kontak">${icon('message-circle')} Hubungi Saya</a>
      </div>
      <ul class="hero__stats" data-intro>
        <li><b>${nDesign}</b><span>Karya desain</span></li>
        <li><b>${nApps}</b><span>Website & aplikasi</span></li>
        <li><b>${certificates.length}</b><span>Sertifikat & kegiatan</span></li>
      </ul>
    </div>
    <a class="hero__scroll" href="#tentang"><span>Gulir untuk melihat</span>${icon('arrow-down')}</a>
  </section>`;
}

/* ------------------------------------------------------------ tentang */
function about() {
  const photo = profile.photo
    ? `<img src="${profile.photo}" alt="Foto ${esc(profile.name)}" width="800" height="1000" loading="lazy">`
    : `<span class="profile-card__mono" aria-hidden="true">${esc(profile.monogram)}</span>`;
  return `
  <section class="sec" id="tentang" aria-labelledby="tentang-title">
    <div class="wrap about-grid">
      <aside class="profile-card" data-reveal>
        <div class="profile-card__photo">${photo}</div>
        <dl class="facts">
          <div><dt>${icon('user-round')} Nama</dt><dd>${esc(profile.name)}</dd></div>
          <div><dt>${icon('briefcase')} Profesi</dt><dd>${esc(profile.roleId)}</dd></div>
          <div><dt>${icon('map-pin')} Domisili</dt><dd>${esc(profile.location)}</dd></div>
          <div><dt>${icon('graduation-cap')} Pendidikan</dt><dd>SMK Negeri 1 Cibinong — Multimedia</dd></div>
        </dl>
        <a class="btn btn--ghost btn--block" href="${profile.cv}" download>${icon('download')} Unduh CV</a>
      </aside>
      <div>
        ${head('user-round', 'Tentang Saya', 'Kenalan dulu, yuk')}
        <div class="about-text">${profile.intro.map((p) => `<p data-reveal>${esc(p)}</p>`).join('')}</div>
        <h3 class="sub-title" data-reveal>Minat profesional</h3>
        <ul class="interest-list">${profile.interests.map((t) => `<li data-reveal>${icon(t.icon)}<span>${esc(t.text)}</span></li>`).join('')}</ul>
        <h3 class="sub-title" data-reveal>Cara saya bekerja</h3>
        <ol class="approach">${profile.approach.map((a, i) => `<li data-reveal><span class="approach__ico">${icon(a.icon)}</span><span class="approach__step">Langkah ${i + 1}</span><b>${esc(a.title)}</b><p>${esc(a.text)}</p></li>`).join('')}</ol>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------ keahlian */
function skillsSec() {
  return `
  <section class="sec sec--alt" id="keahlian" aria-labelledby="keahlian-title">
    <div class="wrap">
      ${head('wrench', 'Keahlian', 'Apa yang bisa saya kerjakan', 'Empat bidang yang sering saling terhubung dalam satu proyek, beserta software yang saya pakai.')}
      <div class="skill-cards">${skills.map((s) => `
        <article class="skill-card" data-reveal>
          <span class="skill-card__ico">${icon(s.icon)}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
          ${toolChips(s.tools)}
        </article>`).join('')}
      </div>
      <h3 class="sub-title" data-reveal>Software yang saya kuasai</h3>
      <ul class="tools-grid">${Object.keys(tools).map((k) => `<li class="tool" data-reveal>${toolIcon(k)}<span class="tool__name">${esc(tools[k].name)}</span><span class="tool__group">${esc(tools[k].group)}</span></li>`).join('')}</ul>
    </div>
  </section>`;
}

/* ------------------------------------------------------------ karya desain (masonry) */
function workCard(w) {
  const cover = w.images[0];
  const many = w.images.length > 1;
  return `
  <button class="work-card" type="button" data-work="${w.id}" data-category="${esc(w.category)}" data-ratio="${cover.ratio}" aria-label="${esc(w.title)} — ${esc(w.category)}${many ? `, ${w.images.length} gambar` : ''}. Klik untuk memperbesar">
    <span class="work-card__media" style="aspect-ratio:${cover.ratio}">
      <img src="${cover.sm}" alt="${esc(cover.alt)}" loading="lazy" decoding="async">
      <span class="work-card__zoom">${icon('eye')} ${many ? `${w.images.length} gambar` : 'Perbesar'}</span>
    </span>
    <span class="work-card__info">
      <span class="work-card__title">${esc(w.title)}</span>
      <span class="work-card__cat">${esc(w.category)}${w.year ? ` · ${esc(w.year)}` : ''}</span>
    </span>
  </button>`;
}

function designSec() {
  const used = designCategories.filter((c) => designWorks.some((w) => w.category === c));
  const count = (c) => designWorks.filter((w) => w.category === c).length;
  const chips = [`<button class="chip" type="button" data-filter="all" aria-pressed="true">Semua <sup>${designWorks.length}</sup></button>`]
    .concat(used.map((c) => `<button class="chip" type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)} <sup>${count(c)}</sup></button>`)).join('');
  return `
  <section class="sec" id="karya" aria-labelledby="karya-title">
    <div class="wrap">
      ${head('palette', 'Karya Desain Grafis', 'Pilihan karya desain', `<span class="howto">${icon('mouse-pointer-click')}</span> Pilih kategori, lalu <b>klik gambar</b> untuk melihatnya lebih besar.`)}
      <div class="filters" role="group" aria-label="Saring berdasarkan kategori" data-reveal>${chips}</div>
      <div class="masonry" id="gallery" aria-live="polite">${designWorks.map(workCard).join('')}</div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------ UI/UX */
function uiuxSec() {
  const list = shown(uiuxProjects);
  if (!list.length) return '';
  return `
  <section class="sec sec--alt" id="uiux" aria-labelledby="uiux-title">
    <div class="wrap">
      ${head('smartphone', 'Desain UI/UX', 'Merancang aplikasi yang mudah dipakai', 'Dari alur pengguna sampai tampilan akhir.')}
      ${list.map((p) => {
        const find = (re, k) => p.screens.find((s) => re.test(s.src)) || p.screens[k];
        const pick = [find(/dashboard/, 0), find(/materi\./, 1), find(/kuis/, 2)].filter(Boolean);
        return `
      <article class="case">
        <div class="case__visual" data-reveal><div class="phone-stack">${pick.map((s) => `<div class="phone"><img src="${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div>`).join('')}</div></div>
        <div class="case__info">
          <h3 class="case__title" data-reveal>${esc(p.title)}</h3>
          <p class="case__kicker" data-reveal>${esc(p.kicker)}</p>
          <p class="case__summary" data-reveal>${esc(p.summary)}</p>
          <div class="case__meta" data-reveal>${status(p.status)}<span class="tag">${esc(p.platform)}</span></div>
          <ul class="mini-features" data-reveal>${p.features.map((f) => `<li>${icon(f.icon)}${esc(f.name)}</li>`).join('')}</ul>
          <div class="case__actions" data-reveal>
            <button class="btn btn--primary" type="button" data-project="uiux:${p.id}">Lihat detail & semua layar ${icon('arrow-right')}</button>
          </div>
        </div>
      </article>`;
      }).join('')}
    </div>
  </section>`;
}

/* ------------------------------------------------------------ website & program */
function devCard(p) {
  const desk = p.screens.find((s) => s.device === 'desktop' || s.device === 'brand');
  const mob = p.screens.find((s) => s.device === 'mobile');
  const cover = desk || mob;
  return `
  <article class="dev-card" data-reveal>
    <button class="dev-card__media ${desk ? '' : 'dev-card__media--phone'}" type="button" data-project="dev:${p.id}" aria-label="Lihat detail ${esc(p.title)}">
      ${cover ? `<img src="${cover.src}" alt="${esc(cover.alt)}" loading="lazy" decoding="async">` : icon('code-xml')}
    </button>
    <div class="dev-card__body">
      <div class="dev-card__top"><h3>${esc(p.title)}</h3>${status(p.status)}</div>
      <p class="dev-card__kicker">${esc(p.kicker)}</p>
      <p class="dev-card__summary">${esc(p.summary)}</p>
      ${tags(p.tech)}
      <div class="dev-card__actions">
        <button class="btn btn--primary btn--sm" type="button" data-project="dev:${p.id}">Lihat detail ${icon('arrow-right')}</button>
        ${p.link ? `<a class="btn btn--ghost btn--sm" href="${esc(p.link)}" target="_blank" rel="noopener">Kunjungi situs ${icon('external-link')}</a>` : ''}
      </div>
    </div>
  </article>`;
}

function devSec() {
  return `
  <section class="sec" id="web" aria-labelledby="web-title">
    <div class="wrap">
      ${head('code-xml', 'Website & Program', 'Website dan aplikasi yang saya buat', 'Klik salah satu untuk melihat fitur, teknologi, dan semua tangkapan layarnya.')}
      <div class="dev-grid">${shown(devProjects).map(devCard).join('')}</div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------ pengalaman */
function expSec() {
  return `
  <section class="sec sec--alt" id="pengalaman" aria-labelledby="pengalaman-title">
    <div class="wrap exp-grid">
      <div>
        ${head('briefcase', 'Pengalaman', 'Pengalaman & pendidikan', 'Diurutkan dari yang paling awal.')}
        <ol class="timeline">${timeline.map((t) => `
          <li class="tl-item" data-reveal>
            <span class="tl-item__ico">${icon(t.icon)}</span>
            <p class="tl-item__period">${esc(t.period)} <span class="tl-item__type">${esc(t.type)}</span></p>
            <h3>${esc(t.title)}</h3><p class="tl-item__sub">${esc(t.subtitle)}</p>
            <ul>${t.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>
          </li>`).join('')}
        </ol>
      </div>
      <div>
        <h3 class="sub-title sub-title--first" data-reveal>Sertifikat & kegiatan</h3>
        <ul class="cert-list">${certificates.map((c) => `<li data-reveal><span class="cert-list__ico">${icon('award')}</span><div><b>${esc(c.title)}</b><span class="cert-list__meta">${esc(c.date)} · ${esc(c.issuer)}</span></div></li>`).join('')}</ul>
      </div>
    </div>
  </section>`;
}

/* ------------------------------------------------------------ kontak */
function contactSec() {
  const lines = [
    { i: 'mail', k: 'Email', v: profile.email, href: mailto() },
    { i: 'message-circle', k: 'WhatsApp', v: profile.whatsappDisplay, href: waLink('Halo Ikrom, saya melihat portofolio kamu dan ingin berdiskusi tentang sebuah proyek.') },
    profile.linkedin && { i: 'briefcase', k: 'LinkedIn', v: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin },
    profile.github && { i: 'code-xml', k: 'GitHub', v: profile.github.replace(/^https?:\/\/(www\.)?/, ''), href: profile.github },
    profile.behance && { i: 'palette', k: 'Behance', v: profile.behance.replace(/^https?:\/\/(www\.)?/, ''), href: profile.behance },
    { i: 'map-pin', k: 'Domisili', v: profile.location },
  ].filter(Boolean);
  return `
  <section class="sec contact" id="kontak" aria-labelledby="kontak-title">
    <div class="wrap contact__grid">
      <div data-reveal>
        <p class="eyebrow"><span class="eyebrow__ico">${icon('mail')}</span>Kontak</p>
        <h2 class="contact__title" id="kontak-title">Ayo kerja sama!</h2>
        <p class="sec-lede">Punya ide brand, aplikasi, atau website? Saya terbuka untuk proyek freelance, kolaborasi, dan pekerjaan di bidang kreatif.</p>
        <div class="contact__actions">
          <a class="btn btn--primary btn--lg" href="${waLink('Halo Ikrom, saya melihat portofolio kamu dan ingin bekerja sama.')}" target="_blank" rel="noopener">${icon('message-circle')} Ayo kerja sama</a>
          <a class="btn btn--ghost btn--lg" href="${mailto('Tawaran proyek — dari portofolio')}">${icon('mail')} Kirim email</a>
          <a class="btn btn--ghost btn--lg" href="${profile.cv}" download>${icon('download')} Unduh CV</a>
        </div>
      </div>
      <ul class="contact__lines">${lines.map((l) => `<li data-reveal>${l.href
        ? `<a class="contact-line" href="${esc(l.href)}"${l.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><span class="contact-line__ico">${icon(l.i)}</span><span class="contact-line__k">${esc(l.k)}</span><b>${esc(l.v)}</b></a>`
        : `<div class="contact-line"><span class="contact-line__ico">${icon(l.i)}</span><span class="contact-line__k">${esc(l.k)}</span><b>${esc(l.v)}</b></div>`}</li>`).join('')}
      </ul>
    </div>
    <footer class="wrap site-foot">
      <span>&copy; 2026 ${esc(profile.name)} · ${esc(profile.tagline)}</span>
      <span class="site-foot__right">
        <button class="foot-btn" id="motion-btn" type="button" aria-pressed="false">Matikan animasi</button>
        <a class="foot-btn" href="#beranda">${icon('arrow-down')} Kembali ke atas</a>
      </span>
    </footer>
  </section>`;
}

/* ------------------------------------------------------------ detail proyek */
function csSection(label, ico, body) {
  return `<section class="cs-section"><p class="cs-section__label"><span class="cs-section__ico">${icon(ico)}</span>${esc(label)}</p><div class="cs-section__body">${body}</div></section>`;
}
function screensGrid(list) {
  const wide = list.some((x) => x.device !== 'mobile');
  return `<div class="cs-screens ${wide ? 'cs-screens--desk' : ''}">${list.map((sc, j) => `<button class="cs-screen cs-screen--${sc.device || 'mobile'}" type="button" data-shot="${j}"><span class="cs-screen__img"><img src="${sc.src}" alt="${esc(sc.alt)}" loading="lazy" decoding="async"></span><span class="cs-screen__cap">${icon('eye')} ${esc(sc.caption || sc.alt)}</span></button>`).join('')}</div>`;
}

export function getProject(area, id) { return shown(area === 'uiux' ? uiuxProjects : devProjects).find((p) => p.id === id); }

export function renderCaseStudy(area, id) {
  const list = shown(area === 'uiux' ? uiuxProjects : devProjects);
  const i = list.findIndex((p) => p.id === id);
  if (i < 0) return null;
  const p = list[i];
  const all = [...shown(uiuxProjects).map((x) => ['uiux', x]), ...shown(devProjects).map((x) => ['dev', x])];
  const k = all.findIndex(([a, x]) => a === area && x.id === id);
  const [nArea, next] = all[(k + 1) % all.length];
  const s = [];
  if (area === 'uiux') {
    s.push(csSection('Gambaran umum', 'info', `<p>${esc(p.summary)}</p>`));
    if (p.goal) s.push(csSection('Tujuan', 'target', `<p>${esc(p.goal)}</p>`));
    if (p.problem) s.push(csSection('Masalah yang diselesaikan', 'lightbulb', `<p>${esc(p.problem)}</p>`));
    if (p.process) s.push(csSection('Proses desain', 'compass', `<ol class="cs-list">${p.process.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`));
    if (Array.isArray(p.userFlow)) s.push(csSection('Alur pengguna', 'arrow-right', `<ol class="cs-flow">${p.userFlow.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`));
    s.push(csSection('Fitur', 'layers', `<ul class="cs-features">${p.features.map((f) => `<li><span class="cs-features__ico">${icon(f.icon)}</span><b>${esc(f.name)}</b><p>${esc(f.text)}</p></li>`).join('')}</ul>`));
    if (p.screens.length) s.push(csSection('Tampilan aplikasi', 'smartphone', `<p class="cs-hint">${icon('mouse-pointer-click')} Klik layar mana pun untuk memperbesar.</p>${screensGrid(p.screens)}`));
    if (p.prototype) s.push(csSection('Prototipe', 'play', `<a class="btn btn--primary" href="${esc(p.prototype)}" target="_blank" rel="noopener">Buka prototipe Figma ${icon('external-link')}</a>`));
  } else {
    s.push(csSection('Tentang proyek', 'info', `<p>${esc(p.summary)}</p>`));
    if (p.features) s.push(csSection('Fitur', 'layers', `<ul class="cs-list">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`));
    if (p.screens.length) s.push(csSection(p.visual === 'brand' ? 'Aset visual' : 'Tangkapan layar', 'image', `<p class="cs-hint">${icon('mouse-pointer-click')} Klik gambar untuk memperbesar.</p>${screensGrid(p.screens)}`));
    if (p.result) s.push(csSection('Hasil', 'check', `<p>${esc(p.result)}</p>`));
    if (p.link || p.repo) s.push(csSection('Tautan', 'external-link', `<div class="case__actions" style="margin:0">${p.link ? `<a class="btn btn--primary" href="${esc(p.link)}" target="_blank" rel="noopener">Kunjungi situs ${icon('external-link')}</a>` : ''}${p.repo ? `<a class="btn btn--ghost" href="${esc(p.repo)}" target="_blank" rel="noopener">Repository ${icon('external-link')}</a>` : ''}</div>`));
    if (p.related) s.push(csSection('Lihat juga', 'arrow-right', `<button class="link-arrow" type="button" data-project="${p.related.replace('/', ':')}">Studi kasus desain UI/UX-nya</button>`));
  }
  const meta = [
    status(p.status) && `<div><dt>Status</dt><dd>${status(p.status)}${p.statusNote ? `<p class="cs-meta__note">${esc(p.statusNote)}</p>` : ''}</dd></div>`,
    p.role && `<div><dt>Peran saya</dt><dd>${esc(p.role)}</dd></div>`,
    `<div><dt>${area === 'uiux' ? 'Tools' : 'Teknologi'}</dt><dd>${area === 'uiux' ? toolChips(p.tools) : tags(p.tech)}</dd></div>`,
    p.platform && `<div><dt>Platform</dt><dd>${esc(p.platform)}</dd></div>`,
  ].filter(Boolean).join('');
  const html = `
    <header class="cs-hero">
      <p class="cs-hero__kicker">${esc(p.kicker)}</p>
      <h2 class="cs-hero__title" id="detail-title" tabindex="-1">${esc(p.title)}</h2>
      <dl class="cs-meta">${meta}</dl>
    </header>
    ${s.join('')}
    <footer class="cs-next">
      ${all.length > 1 ? `<button class="next-link" type="button" data-project="${nArea}:${next.id}"><span class="next-link__eyebrow">Proyek berikutnya</span><b>${esc(next.title)} ${icon('arrow-right')}</b></button>` : ''}
      <button class="btn btn--ghost" type="button" data-close-detail>${icon('arrow-left')} Kembali ke halaman utama</button>
    </footer>`;
  return { html, project: p };
}

/* ------------------------------------------------------------ publik */
export function renderPage(main) {
  main.innerHTML = hero() + about() + skillsSec() + designSec() + uiuxSec() + devSec() + expSec() + contactSec();
}
export function renderNav(navEl, menuEl) {
  const links = SECTIONS.filter((s) => s.id !== 'uiux' || shown(uiuxProjects).length);
  navEl.innerHTML = links.map((s) => `<a href="#${s.id}" data-nav="${s.id}">${esc(s.label)}</a>`).join('');
  menuEl.innerHTML = links.map((s) => `<li><a href="#${s.id}" data-nav="${s.id}"><span class="menu__ico">${icon(s.icon)}</span><b>${esc(s.label)}</b></a></li>`).join('');
}
export function findWork(id) { return designWorks.find((w) => w.id === id); }
export { profile, icon };
