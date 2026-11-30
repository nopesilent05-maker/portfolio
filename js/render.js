/* =========================================================================
   render.js — membangun setiap halaman (ruang) dan studi kasus dari projects.js
   ========================================================================= */
import {
  profile, skills, tools, timeline, certificates, designCategories, designWorks,
  uiuxProjects, devProjects, STATUS,
} from './projects.js';
import { icon } from './icons.js';

/* Data setiap bagian — dipakai beranda, menu, dan halaman. */
export const SECTORS = {
  design: {
    num: '01', icon: 'palette', name: 'Desain Grafis', label: 'Galeri Desain Grafis',
    sub: 'Poster, konten sosmed, iklan', title: ['Galeri', 'Desain', 'Grafis'],
    desc: 'Kumpulan karya desain grafis: poster, konten media sosial, iklan, materi promosi, logo, manipulasi foto, dan thumbnail.',
  },
  uiux: {
    num: '02', icon: 'smartphone', name: 'Desain UI/UX', label: 'Desain UI/UX',
    sub: 'Tampilan aplikasi & web', title: ['Desain', 'UI/UX'],
    desc: 'Rancangan tampilan dan alur aplikasi — CLASSHUB dan NgajiYuk.',
  },
  dev: {
    num: '03', icon: 'code-xml', name: 'Website & Program', label: 'Website & Program',
    sub: 'Website & aplikasi buatan saya', title: ['Website', '& Program'],
    desc: 'Website company profile, website katalog, dan aplikasi PHP & MySQL yang pernah saya kerjakan.',
  },
  about: {
    num: '04', icon: 'user-round', name: 'Tentang Saya', label: 'Tentang Saya',
    sub: 'Profil, keahlian, pengalaman', title: ['Tentang', 'Saya'],
    desc: 'Kenalan dulu: siapa saya, keahlian dan software yang saya kuasai, serta pengalaman saya.',
  },
  contact: {
    num: '05', icon: 'mail', name: 'Kontak', label: 'Kontak',
    sub: 'Hubungi saya', title: ['Ayo', 'Kerja', 'Sama'],
    desc: 'Terbuka untuk proyek freelance, kolaborasi, dan pekerjaan di bidang kreatif.',
  },
  work: {
    num: '00', icon: 'layers', name: 'Semua Karya', label: 'Semua Karya',
    sub: 'Daftar semua proyek', title: ['Semua', 'Karya'],
    desc: 'Semua proyek dalam satu daftar. Klik salah satu untuk melihat detailnya.',
  },
};
export const PORTAL_ORDER = ['design', 'uiux', 'dev', 'about', 'contact'];

/* ------------------------------------------------------------ helpers */
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const status = (key) => {
  const s = STATUS[key];
  return s ? `<span class="status" data-tone="${s.tone}">${esc(s.label)}</span>` : '';
};
const tags = (list = []) => `<ul class="tags">${list.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>`;
const toolIcon = (key, cls = '') => {
  const t = tools[key]; if (!t) return '';
  return t.file
    ? `<span class="tool-ico ${cls}"><img src="assets/icons/tools/${t.file}.svg" alt="" width="24" height="24" loading="lazy"></span>`
    : `<span class="tool-ico tool-ico--glyph ${cls}">${icon(t.icon || 'wrench')}</span>`;
};
const toolChips = (keys = []) => `<ul class="tool-chips">${keys.map((k) => tools[k] ? `<li>${toolIcon(k, 'tool-ico--sm')}<span>${esc(tools[k].name)}</span></li>` : '').join('')}</ul>`;
const splitTitle = (words) => words.map((w) => `<span class="w"><span>${esc(w)}</span></span>`).join(' ');
const mailto = (subject) => `mailto:${profile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
const waLink = (text) => `https://wa.me/${profile.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
const visibleDev = () => devProjects.filter((p) => !p.hidden);

function hero(id, extra = '') {
  const s = SECTORS[id];
  return `
  <header class="room__hero">
    <div class="room__hero-text">
      <p class="eyebrow" data-hero><span class="eyebrow__ico">${icon(s.icon)}</span>${esc(s.label)}</p>
      <h2 class="room__title" id="room-${id}-title" tabindex="-1">${splitTitle(s.title)}</h2>
      <p class="room__lede" data-hero>${esc(s.desc)}</p>
      ${extra}
    </div>
    <p class="scroll-cue" aria-hidden="true"><span>Gulir ke bawah</span>${icon('arrow-down')}</p>
  </header>`;
}

function nextRoom(id) {
  const i = PORTAL_ORDER.indexOf(id);
  const next = PORTAL_ORDER[(i + 1) % PORTAL_ORDER.length];
  const ns = SECTORS[next];
  return `
  <footer class="room__next">
    <a class="next-link" href="#/${next}"><span class="next-link__eyebrow">Lanjut lihat</span><b>${esc(ns.label)} ${icon('arrow-right')}</b></a>
    <a class="btn btn--ghost" href="#/">${icon('house')} Kembali ke Beranda</a>
  </footer>`;
}

const room = (id, inner) => `<section class="room" id="room-${id}" data-room="${id}" aria-labelledby="room-${id}-title"><div class="room__scroll" data-scroll><div class="room__content">${inner}</div></div></section>`;

/* ------------------------------------------------------------ galeri desain */
function workCard(w, i) {
  const cover = w.images[0];
  const ratio = cover.ratio;
  let size = '';
  if (ratio >= 2) size = 'work-card--wide';
  else if (ratio >= 1.3) size = 'work-card--half';
  else if (i % 3 === 1) size = 'work-card--offset';
  const shown = Math.min(Math.max(ratio, 0.66), 2.6);
  const many = w.images.length > 1;
  return `
  <button class="work-card ${size}" type="button" data-work="${w.id}" data-category="${esc(w.category)}" data-cursor="Lihat" aria-label="${esc(w.title)} — ${esc(w.category)}${many ? `, ${w.images.length} gambar` : ''}. Klik untuk memperbesar">
    <div class="work-card__media" data-reveal-img style="aspect-ratio:${shown.toFixed(3)}">
      <img src="${cover.sm}" alt="${esc(cover.alt)}" loading="lazy" decoding="async">
      <span class="work-card__zoom">${icon('eye')} ${many ? `Lihat ${w.images.length} gambar` : 'Perbesar'}</span>
    </div>
    <div class="work-card__info" data-reveal>
      <p class="work-card__title">${esc(w.title)}</p>
      <span class="work-card__cat">${esc(w.category)}${w.year ? ` · ${esc(w.year)}` : ''}</span>
    </div>
  </button>`;
}

function renderDesign() {
  const used = designCategories.filter((c) => designWorks.some((w) => w.category === c));
  const count = (c) => designWorks.filter((w) => w.category === c).length;
  const totalImages = designWorks.reduce((n, w) => n + w.images.length, 0);
  const chips = [`<button class="chip" type="button" data-filter="all" aria-pressed="true">Semua <sup>${designWorks.length}</sup></button>`]
    .concat(used.map((c) => `<button class="chip" type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)} <sup>${count(c)}</sup></button>`))
    .join('');
  return room('design', `
    ${hero('design', `<div class="room__stats" data-hero><div><b>${designWorks.length}</b><span>Proyek</span></div><div><b>${totalImages}</b><span>Gambar</span></div><div><b>${used.length}</b><span>Kategori</span></div></div>`)}
    <div class="room__body">
      <section class="section" aria-labelledby="design-gallery-title">
        <div class="section__head">
          <h3 class="section__title" id="design-gallery-title" data-reveal>Pilihan karya desain</h3>
          <p class="section__lede" data-reveal><span class="howto">${icon('mouse-pointer-click')}</span> Pilih kategori untuk menyaring karya, lalu <b>klik gambar</b> untuk melihatnya lebih besar. Gunakan tombol panah untuk melihat gambar berikutnya.</p>
        </div>
        <div class="filters" role="group" aria-label="Saring berdasarkan kategori" data-reveal>${chips}</div>
        <div class="gallery" id="gallery" aria-live="polite">
          ${designWorks.map(workCard).join('')}
        </div>
      </section>
      ${nextRoom('design')}
    </div>`);
}

/* ------------------------------------------------------------ UI/UX */
function featureBoard(p) {
  return `<div class="feature-board" data-parallax>
    <div class="feature-board__bar"><i></i><i></i><i></i><span>${esc(p.title)}</span></div>
    <ul class="feature-board__grid">${p.features.map((f) => `<li>${icon(f.icon)}<b>${esc(f.name)}</b></li>`).join('')}</ul>
    <p class="feature-board__note">Ilustrasi konsep fitur</p>
  </div>`;
}

function caseVisual(p) {
  if (p.screens.length) {
    const find = (re, k) => p.screens.find((s) => re.test(s.src)) || p.screens[k];
    const pick = [find(/dashboard/, 0), find(/materi\./, 1), find(/kuis/, 2)].filter(Boolean);
    return `<div class="phone-stack">${pick.map((s) => `<div class="phone" data-parallax><img src="${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div>`).join('')}</div>`;
  }
  return featureBoard(p);
}

function renderUiux() {
  return room('uiux', `
    ${hero('uiux', `<div class="room__stats" data-hero><div><b>${pad(uiuxProjects.length)}</b><span>Produk</span></div><div><b>${uiuxProjects.reduce((n, p) => n + p.features.length, 0)}</b><span>Fitur dirancang</span></div></div>`)}
    <div class="room__body">
      <section class="section lab-grid" aria-label="Proyek UI/UX">
        ${uiuxProjects.map((p, i) => `
        <article class="case" data-case="${p.id}">
          <div class="case__visual" data-reveal>${caseVisual(p)}</div>
          <div class="case__info">
            <p class="case__num" aria-hidden="true" data-reveal>${pad(i + 1)}</p>
            <h3 class="case__title" data-reveal>${esc(p.title)}</h3>
            <p class="case__kicker" data-reveal>${esc(p.kicker)}</p>
            <p class="case__summary" data-reveal>${esc(p.summary)}</p>
            <div class="case__meta" data-reveal>${status(p.status)}<span class="tag">${esc(p.platform)}</span></div>
            <ul class="mini-features" data-reveal>${p.features.slice(0, 6).map((f) => `<li>${icon(f.icon)}${esc(f.name)}</li>`).join('')}</ul>
            <div class="case__actions" data-reveal>
              <a class="btn btn--primary magnetic" href="#/uiux/${p.id}" data-cursor="Buka"><span class="btn__label">Lihat detail proyek</span>${icon('arrow-right', 'btn__icon')}</a>
              ${p.prototype ? `<a class="btn btn--ghost" href="${esc(p.prototype)}" target="_blank" rel="noopener">Prototipe Figma ${icon('external-link')}</a>` : ''}
            </div>
          </div>
        </article>`).join('')}
      </section>
      ${nextRoom('uiux')}
    </div>`);
}

/* ------------------------------------------------------------ website & program */
function devVisual(p) {
  if (p.visual === 'brand') {
    const b = p.screens[0];
    return `<div class="panel brand-panel" data-tilt><img src="${b.src}" alt="${esc(b.alt)}" loading="lazy" decoding="async"></div>`;
  }
  const desk = p.screens.filter((s) => s.device === 'desktop');
  const mob = p.screens.filter((s) => s.device === 'mobile');
  if (!desk.length) {
    return `<div class="panel" data-tilt><div class="phone-stack" style="height:clamp(380px,40vw,520px)">${mob.slice(0, 3).map((s) => `<div class="phone"><img src="${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div>`).join('')}</div></div>`;
  }
  const url = p.link ? p.link.replace(/^https?:\/\//, '') : `${p.id}.local`;
  const float = mob[0] ? `<div class="panel__float"><img src="${mob[0].src}" alt="${esc(mob[0].alt)}" loading="lazy" decoding="async"></div>` : '';
  return `<div class="panel" data-tilt><div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">${esc(url)}</span></div><div class="browser__view"><img src="${desk[0].src}" alt="${esc(desk[0].alt)}" loading="lazy" decoding="async"></div></div>${float}</div>`;
}

function renderDev() {
  const list = visibleDev();
  return room('dev', `
    ${hero('dev', `<div class="room__stats" data-hero><div><b>${pad(list.length)}</b><span>Proyek</span></div><div><b>${pad(new Set(list.flatMap((p) => p.tech)).size)}</b><span>Teknologi</span></div></div>`)}
    <div class="room__body">
      <section class="section" aria-labelledby="dev-title">
        <div class="section__head">
          <h3 class="section__title" id="dev-title" data-reveal>Proyek yang pernah saya buat</h3>
          <p class="section__lede" data-reveal><span class="howto">${icon('mouse-pointer-click')}</span> Klik <b>“Lihat detail proyek”</b> untuk melihat fitur, teknologi, dan semua tangkapan layarnya.</p>
        </div>
        <div class="dev-list">
          ${list.map((p, i) => `
          <article class="dev-item">
            <div class="dev-item__visual" data-reveal>${devVisual(p)}</div>
            <div class="dev-item__info">
              <p class="dev-item__count" data-reveal>${pad(i + 1)} / ${pad(list.length)}</p>
              <h3 class="dev-item__title" data-reveal>${esc(p.title)}</h3>
              <p class="dev-item__kicker" data-reveal>${esc(p.kicker)}</p>
              <p class="dev-item__summary" data-reveal>${esc(p.summary)}</p>
              ${status(p.status) ? `<div class="case__meta" data-reveal>${status(p.status)}</div>` : ''}
              <div data-reveal>${tags(p.tech)}</div>
              <div class="dev-item__actions" data-reveal>
                <a class="btn btn--primary magnetic" href="#/dev/${p.id}" data-cursor="Buka"><span class="btn__label">Lihat detail proyek</span>${icon('arrow-right', 'btn__icon')}</a>
                ${p.link ? `<a class="btn btn--ghost" href="${esc(p.link)}" target="_blank" rel="noopener">Kunjungi situs ${icon('external-link')}</a>` : ''}
                ${p.repo ? `<a class="btn btn--ghost" href="${esc(p.repo)}" target="_blank" rel="noopener">Repository ${icon('external-link')}</a>` : ''}
              </div>
            </div>
          </article>`).join('')}
        </div>
      </section>
      ${nextRoom('dev')}
    </div>`);
}

/* ------------------------------------------------------------ tentang (+ keahlian, pengalaman) */
function renderAbout() {
  const photo = profile.photo
    ? `<img src="${profile.photo}" alt="Foto ${esc(profile.name)}" loading="lazy">`
    : `<span class="profile-card__mono" aria-hidden="true">${esc(profile.monogram)}</span>`;
  const allTools = Object.keys(tools);
  return room('about', `
    ${hero('about', `<nav class="jump-links" data-hero aria-label="Langsung ke bagian">
      <a href="#/about/profil">${icon('user-round')} Profil</a>
      <a href="#/about/skills">${icon('wrench')} Keahlian</a>
      <a href="#/about/experience">${icon('briefcase')} Pengalaman</a>
    </nav>`)}
    <div class="room__body">
      <section class="section" id="profil" aria-labelledby="about-profile-title">
        <div class="about-grid">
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
            <h3 class="section__title" id="about-profile-title" tabindex="-1" data-reveal>Profil singkat</h3>
            <div class="about-text">${profile.intro.map((p) => `<p data-reveal>${esc(p)}</p>`).join('')}</div>
            <h4 class="sub-title" data-reveal>Minat profesional</h4>
            <ul class="interest-list">${profile.interests.map((t) => `<li data-reveal>${icon(t.icon)}<span>${esc(t.text)}</span></li>`).join('')}</ul>
            <h4 class="sub-title" data-reveal>Cara saya bekerja</h4>
            <ol class="approach">${profile.approach.map((a, i) => `<li data-reveal><span class="approach__ico">${icon(a.icon)}</span><span class="approach__step">Langkah ${i + 1}</span><b>${esc(a.title)}</b><p>${esc(a.text)}</p></li>`).join('')}</ol>
          </div>
        </div>
      </section>

      <section class="section" id="skills" aria-labelledby="skills-title">
        <div class="section__head">
          <h3 class="section__title" id="skills-title" tabindex="-1" data-reveal>Keahlian</h3>
          <p class="section__lede" data-reveal>Empat bidang yang sering saling terhubung dalam satu proyek, beserta software yang saya pakai di tiap bidang.</p>
        </div>
        <div class="skill-cards">${skills.map((s) => `
          <article class="skill-card" data-reveal>
            <span class="skill-card__ico">${icon(s.icon)}</span>
            <h4>${esc(s.title)}</h4>
            <p>${esc(s.text)}</p>
            ${toolChips(s.tools)}
          </article>`).join('')}
        </div>
        <h4 class="sub-title" data-reveal>Software yang saya kuasai</h4>
        <ul class="tools-grid" data-reveal>${allTools.map((k) => `<li class="tool">${toolIcon(k)}<span class="tool__name">${esc(tools[k].name)}</span><span class="tool__group">${esc(tools[k].group)}</span></li>`).join('')}</ul>
      </section>

      <section class="section" id="experience" aria-labelledby="exp-title">
        <div class="section__head">
          <h3 class="section__title" id="exp-title" tabindex="-1" data-reveal>Pengalaman &amp; pendidikan</h3>
          <p class="section__lede" data-reveal>Diurutkan dari yang paling awal.</p>
        </div>
        <ol class="timeline"><span class="timeline__progress" aria-hidden="true"></span>${timeline.map((t) => `
          <li class="tl-item" data-reveal>
            <span class="tl-item__ico">${icon(t.icon)}</span>
            <p class="tl-item__period">${esc(t.period)}<span class="tl-item__type">${esc(t.type)}</span></p>
            <div><h4>${esc(t.title)}</h4><p class="tl-item__sub">${esc(t.subtitle)}</p><ul>${t.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul></div>
          </li>`).join('')}
        </ol>
        <h4 class="sub-title" data-reveal>Sertifikat &amp; kegiatan</h4>
        <ul class="cert-list">${certificates.map((c) => `<li data-reveal><span class="cert-list__ico">${icon('award')}</span><span class="cert-list__date">${esc(c.date)}</span><b>${esc(c.title)}</b><span class="cert-list__issuer">${esc(c.issuer)}</span></li>`).join('')}</ul>
      </section>
      ${nextRoom('about')}
    </div>`);
}

/* ------------------------------------------------------------ kontak */
function renderContact() {
  const lines = [
    { i: 'mail', k: 'Email', v: profile.email, href: mailto() },
    { i: 'message-circle', k: 'WhatsApp', v: profile.whatsappDisplay, href: waLink('Halo Ikrom, saya melihat portofolio kamu dan ingin berdiskusi tentang sebuah proyek.') },
    profile.linkedin && { i: 'briefcase', k: 'LinkedIn', v: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin },
    profile.github && { i: 'code-xml', k: 'GitHub', v: profile.github.replace(/^https?:\/\/(www\.)?/, ''), href: profile.github },
    profile.behance && { i: 'palette', k: 'Behance', v: profile.behance.replace(/^https?:\/\/(www\.)?/, ''), href: profile.behance },
    { i: 'map-pin', k: 'Domisili', v: profile.location },
  ].filter(Boolean);
  return room('contact', `
    <header class="contact-hero">
      <div class="signal" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
      <p class="eyebrow" data-hero><span class="eyebrow__ico">${icon('mail')}</span>Kontak</p>
      <h2 class="contact-hero__title" id="room-contact-title" tabindex="-1">${splitTitle(['Ayo', 'kerja'])}<br>${splitTitle(['sama'])}<em class="w"><span>!</span></em></h2>
      <p class="room__lede" data-hero>Punya ide brand, aplikasi, atau website? Saya terbuka untuk proyek freelance, kolaborasi, dan pekerjaan di bidang kreatif.</p>
      <div class="contact-actions" data-hero>
        <a class="btn btn--primary magnetic" href="${waLink('Halo Ikrom, saya melihat portofolio kamu dan ingin bekerja sama.')}" target="_blank" rel="noopener">${icon('message-circle')}<span class="btn__label">Ayo kerja sama</span></a>
        <a class="btn btn--ghost" href="${mailto('Tawaran proyek — dari portofolio')}">${icon('mail')} Kirim email</a>
        <a class="btn btn--ghost" href="${profile.cv}" download>${icon('download')} Unduh CV</a>
      </div>
    </header>
    <div class="room__body" style="padding-top:0">
      <div class="contact-grid">${lines.map((l) => l.href
        ? `<a class="contact-line" href="${esc(l.href)}"${l.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} data-reveal><span class="contact-line__ico">${icon(l.i)}</span><span class="contact-line__k">${esc(l.k)}</span><b>${esc(l.v)}</b></a>`
        : `<div class="contact-line" data-reveal><span class="contact-line__ico">${icon(l.i)}</span><span class="contact-line__k">${esc(l.k)}</span><b>${esc(l.v)}</b></div>`).join('')}
      </div>
      <footer class="site-foot">
        <span>&copy; 2026 ${esc(profile.name)}</span>
        <span>${esc(profile.tagline)}</span>
        <a href="#/">${icon('house')} Kembali ke Beranda</a>
      </footer>
    </div>`);
}

/* ------------------------------------------------------------ semua karya */
function renderWork() {
  const row = (href, title, cat, preview, attrs = '', st = '', ico = 'image') => `
    <a class="work-row" href="${href}" ${attrs} data-reveal>
      <span class="work-row__thumb">${preview ? `<img src="${preview}" alt="" loading="lazy">` : icon(ico)}</span>
      <span class="work-row__title">${esc(title)}</span>
      <span class="work-row__cat">${esc(cat)}</span>
      ${st}
      <span class="work-row__go">${icon('arrow-right')}</span>
    </a>`;
  const thumbOf = (p) => (p.screens.find((s) => s.device !== 'diagram') || {}).src;
  const group = (id, rows) => `<div class="work-group"><div class="work-group__head"><h4>${icon(SECTORS[id].icon)} ${esc(SECTORS[id].label)}</h4><a class="link-arrow" href="#/${id}">Buka halamannya</a></div><div class="work-list">${rows}</div></div>`;
  const list = visibleDev();
  return room('work', `
    ${hero('work', `<div class="room__stats" data-hero><div><b>${designWorks.length + uiuxProjects.length + list.length}</b><span>Proyek</span></div><div><b>03</b><span>Bidang</span></div></div>`)}
    <div class="room__body">
      <section class="section" aria-label="Semua proyek">
        ${group('uiux', uiuxProjects.map((p) => row(`#/uiux/${p.id}`, p.title, p.kicker, thumbOf(p), '', status(p.status), p.features[0]?.icon)).join(''))}
        ${group('dev', list.map((p) => row(`#/dev/${p.id}`, p.title, p.kicker, thumbOf(p), '', status(p.status))).join(''))}
        ${group('design', designWorks.map((w) => row('#/design', w.title, w.category, w.images[0].sm, `data-open-work="${w.id}"`)).join(''))}
      </section>
      <footer class="room__next"><a class="next-link" href="#/contact"><span class="next-link__eyebrow">Tertarik?</span><b>Hubungi saya ${icon('arrow-right')}</b></a><a class="btn btn--ghost" href="#/">${icon('house')} Kembali ke Beranda</a></footer>
    </div>`);
}

/* ------------------------------------------------------------ studi kasus */
function csSection(label, ico, body) {
  return `<section class="cs-section"><p class="cs-section__label"><span class="cs-section__ico">${icon(ico)}</span>${esc(label)}</p><div class="cs-section__body">${body}</div></section>`;
}

function screensGrid(list) {
  const wide = list.some((x) => x.device !== 'mobile');
  return `<div class="cs-screens ${wide ? 'cs-screens--desk' : ''}">${list.map((sc, j) => `<button class="cs-screen cs-screen--${sc.device || 'mobile'}" type="button" data-shot="${j}" data-cursor="Lihat"><div class="cs-screen__img"><img src="${sc.src}" alt="${esc(sc.alt)}" loading="lazy" decoding="async"></div><figcaption>${icon('eye')} ${esc(sc.caption || sc.alt)}</figcaption></button>`).join('')}</div>`;
}

export function renderCaseStudy(area, id) {
  const list = area === 'uiux' ? uiuxProjects : visibleDev();
  const i = list.findIndex((p) => p.id === id);
  if (i < 0) return null;
  const p = list[i];
  const next = list[(i + 1) % list.length];
  const s = [];

  if (area === 'uiux') {
    s.push(csSection('Gambaran umum', 'info', `<p>${esc(p.summary)}</p>`));
    if (p.goal) s.push(csSection('Tujuan', 'target', `<p>${esc(p.goal)}</p>`));
    if (p.problem) s.push(csSection('Masalah yang diselesaikan', 'lightbulb', `<p>${esc(p.problem)}</p>`));
    if (p.process) s.push(csSection('Proses desain', 'compass', `<ol class="cs-list">${p.process.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`));
    if (Array.isArray(p.userFlow)) s.push(csSection('Alur pengguna', 'arrow-right', `<ol class="cs-flow">${p.userFlow.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`));
    else if (p.userFlow) s.push(csSection('Alur pengguna', 'arrow-right', `<img src="${p.userFlow}" alt="Alur pengguna ${esc(p.title)}" loading="lazy">`));
    s.push(csSection('Fitur', 'layers', `<ul class="cs-features">${p.features.map((f) => `<li><span class="cs-features__ico">${icon(f.icon)}</span><b>${esc(f.name)}</b><p>${esc(f.text)}</p></li>`).join('')}</ul>`));
    if (p.wireframes.length) s.push(csSection('Wireframe', 'layout-template', `<div class="cs-screens">${p.wireframes.map((w) => `<img src="${w}" alt="Wireframe" loading="lazy">`).join('')}</div>`));
    if (p.screens.length) s.push(csSection('Tampilan aplikasi', 'smartphone', `<p class="cs-hint">${icon('mouse-pointer-click')} Klik layar mana pun untuk memperbesar.</p>${screensGrid(p.screens)}`));
    if (p.prototype) s.push(csSection('Prototipe', 'play', `<a class="btn btn--primary" href="${esc(p.prototype)}" target="_blank" rel="noopener">Buka prototipe Figma ${icon('external-link')}</a>`));
  } else {
    s.push(csSection('Tentang proyek', 'info', `<p>${esc(p.summary)}</p>`));
    if (p.features) s.push(csSection('Fitur', 'layers', `<ul class="cs-list">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>`));
    if (p.screens.length) s.push(csSection(p.visual === 'brand' ? 'Aset visual' : 'Tangkapan layar', 'image', `<p class="cs-hint">${icon('mouse-pointer-click')} Klik gambar untuk memperbesar.</p>${screensGrid(p.screens)}`));
    if (p.result) s.push(csSection('Hasil', 'check', `<p>${esc(p.result)}</p>`));
    if (p.link || p.repo) s.push(csSection('Tautan', 'external-link', `<div class="case__actions" style="margin:0">${p.link ? `<a class="btn btn--primary" href="${esc(p.link)}" target="_blank" rel="noopener">Kunjungi situs ${icon('external-link')}</a>` : ''}${p.repo ? `<a class="btn btn--ghost" href="${esc(p.repo)}" target="_blank" rel="noopener">Repository ${icon('external-link')}</a>` : ''}</div>`));
    if (p.related) s.push(csSection('Lihat juga', 'arrow-right', `<a class="link-arrow" href="#/${p.related}">Studi kasus desain UI/UX-nya</a>`));
  }

  const areaLabel = SECTORS[area].label;
  const meta = [
    status(p.status) && `<div><dt>Status</dt><dd>${status(p.status)}${p.statusNote ? `<p class="cs-meta__note">${esc(p.statusNote)}</p>` : ''}</dd></div>`,
    p.role && `<div><dt>Peran saya</dt><dd>${esc(p.role)}</dd></div>`,
    `<div><dt>${area === 'uiux' ? 'Tools' : 'Teknologi'}</dt><dd>${area === 'uiux' ? toolChips(p.tools) : tags(p.tech)}</dd></div>`,
    p.platform && `<div><dt>Platform</dt><dd>${esc(p.platform)}</dd></div>`,
  ].filter(Boolean).join('');
  const html = `
    <header class="cs-hero">
      <p class="cs-hero__kicker" data-cs>${esc(p.kicker)}</p>
      <h2 class="cs-hero__title" id="detail-title" tabindex="-1">${splitTitle(p.title.split(' — ')[0].split(' '))}</h2>
      ${p.title.includes(' — ') ? `<p class="cs-hero__summary" data-cs>${esc(p.title.split(' — ')[1])}</p>` : ''}
      <dl class="cs-meta" data-cs>${meta}</dl>
    </header>
    ${s.join('')}
    <footer class="cs-next">
      <a class="next-link" href="#/${area}/${next.id}"><span class="next-link__eyebrow">Proyek berikutnya</span><b>${esc(next.title.split(' — ')[0])} ${icon('arrow-right')}</b></a>
      <a class="btn btn--ghost" href="#/${area}">${icon('arrow-left')} Kembali ke ${esc(areaLabel)}</a>
    </footer>`;
  return { html, project: p, crumb: `${areaLabel} / ${p.title.split(' — ')[0]}` };
}

/* ------------------------------------------------------------ publik */
export function renderRooms(container) {
  container.innerHTML = renderDesign() + renderUiux() + renderDev() + renderAbout() + renderContact() + renderWork();
}

export function renderHubUI(labelsEl, dockEl) {
  labelsEl.innerHTML = PORTAL_ORDER.map((id) => {
    const s = SECTORS[id];
    return `<a class="portal-label" href="#/${id}" data-portal="${id}" data-cursor="Masuk" tabindex="-1" aria-hidden="true"><span class="portal-label__ico">${icon(s.icon)}</span><span class="portal-label__name">${esc(s.name)}</span></a>`;
  }).join('');
  dockEl.innerHTML = PORTAL_ORDER.map((id) => {
    const s = SECTORS[id];
    return `<li><a class="dock-card" href="#/${id}" data-dock="${id}"><span class="dock-card__ico">${icon(s.icon)}</span><span class="dock-card__text"><b>${esc(s.name)}</b><small>${esc(s.sub)}</small></span>${icon('arrow-right', 'dock-card__go')}</a></li>`;
  }).join('');
}

export function findWork(id) { return designWorks.find((w) => w.id === id); }
export function getProject(area, id) { return (area === 'uiux' ? uiuxProjects : devProjects).find((p) => p.id === id); }
export { profile, icon };
