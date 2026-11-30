/* =========================================================================
   render.js — builds every room (sector) and case study from projects.js
   ========================================================================= */
import {
  profile, skills, tools, timeline, certificates, designCategories, designWorks,
  uiuxProjects, devProjects, STATUS,
} from './projects.js';

/* Sector metadata — shared by the hub, the menu and the rooms. */
export const SECTORS = {
  design: {
    num: '01', name: 'Creative Design', label: 'Creative Design Gallery', sub: 'Graphic design',
    title: ['Creative', 'Design', 'Gallery'],
    desc: 'Posters, social media, advertising, promotional pieces, photo manipulation and thumbnails.',
  },
  uiux: {
    num: '02', name: 'UI/UX Design', label: 'UI/UX Design Lab', sub: 'Interfaces & flows',
    title: ['UI/UX', 'Design', 'Lab'],
    desc: 'Product thinking, user flows and interfaces — CLASSHUB and NgajiYuk.',
  },
  dev: {
    num: '03', name: 'Web Development', label: 'Development Space', sub: 'Websites & code',
    title: ['Development', 'Space'],
    desc: 'WordPress company profiles, hand-coded websites and PHP & MySQL applications.',
  },
  about: {
    num: '04', name: 'About Me', label: 'About Me', sub: 'Profile, skills, experience',
    title: ['About', 'Ikrom'],
    desc: 'Who I am, what I work with, and where I have learned it.',
  },
  contact: {
    num: '05', name: 'Contact', label: 'Contact', sub: 'Let’s work together',
    title: ['Let’s', 'Talk'],
    desc: 'Open to freelance projects, collaborations and creative roles.',
  },
  work: {
    num: '00', name: 'All Work', label: 'Portfolio Index', sub: 'Every project',
    title: ['Portfolio', 'Index'],
    desc: 'Every project in one list.',
  },
};
export const PORTAL_ORDER = ['design', 'uiux', 'dev', 'about', 'contact'];

/* ------------------------------------------------------------ helpers */
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const status = (key, note) => {
  const s = STATUS[key] || STATUS.tbc;
  return `<span class="status" data-tone="${s.tone}"${note ? ` title="${esc(note)}"` : ''}>${esc(s.label)}</span>`;
};
const tags = (list = []) => `<ul class="tags">${list.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>`;
const slot = (label, hint = 'To be added', inline = false) =>
  `<div class="slot${inline ? ' slot--inline' : ''}"><span class="mono">${esc(hint)}</span><b>${esc(label)}</b></div>`;
const splitTitle = (words) => words.map((w) => `<span class="w"><span>${esc(w)}</span></span>`).join(' ');
const mailto = (subject) => `mailto:${profile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
const waLink = (text) => `https://wa.me/${profile.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

function hero(id, extra = '') {
  const s = SECTORS[id];
  return `
  <header class="room__hero">
    <div class="room__hero-text">
      <p class="eyebrow mono" data-hero>${s.num} — ${esc(s.label)}</p>
      <h2 class="room__title" id="room-${id}-title" tabindex="-1">${splitTitle(s.title)}</h2>
      <p class="room__lede" data-hero>${esc(s.desc)}</p>
      ${extra}
    </div>
    <p class="scroll-cue mono" aria-hidden="true">Scroll</p>
  </header>`;
}

function nextRoom(id) {
  const i = PORTAL_ORDER.indexOf(id);
  const next = PORTAL_ORDER[(i + 1) % PORTAL_ORDER.length];
  const ns = SECTORS[next];
  return `
  <footer class="room__next">
    <a class="next-link" href="#/${next}"><span class="mono">Next sector — ${ns.num}</span><b>${esc(ns.label)} →</b></a>
    <a class="btn btn--ghost" href="#/">← Back to Main Universe</a>
  </footer>`;
}

const room = (id, inner) => `<section class="room" id="room-${id}" data-room="${id}" aria-labelledby="room-${id}-title"><div class="room__scroll" data-scroll><div class="room__content">${inner}</div></div></section>`;

/* ------------------------------------------------------------ design gallery */
function workCard(w, i) {
  const cover = w.images[0];
  const ratio = cover.ratio;
  let size = '';
  if (ratio >= 2) size = 'work-card--wide';
  else if (ratio >= 1.3) size = 'work-card--half';
  else if (i % 3 === 1) size = 'work-card--offset';
  const shown = Math.min(Math.max(ratio, 0.66), 2.6);
  return `
  <button class="work-card ${size}" type="button" data-work="${w.id}" data-category="${esc(w.category)}" data-cursor="View" aria-label="${esc(w.title)} — ${esc(w.category)}, ${w.images.length} image${w.images.length > 1 ? 's' : ''}. Open viewer">
    <div class="work-card__media" data-reveal-img style="aspect-ratio:${shown.toFixed(3)}">
      <img src="${cover.sm}" alt="${esc(cover.alt)}" loading="lazy" decoding="async">
      ${w.images.length > 1 ? `<span class="work-card__count">1 / ${w.images.length}</span>` : ''}
    </div>
    <div class="work-card__info" data-reveal>
      <p class="work-card__title"><span class="work-card__num">${pad(i + 1)}</span>${esc(w.title)}</p>
      <span class="work-card__cat">${esc(w.category)}${w.year ? ` · ${esc(w.year)}` : ''}</span>
    </div>
  </button>`;
}

function renderDesign() {
  const counts = Object.fromEntries(designCategories.map((c) => [c, designWorks.filter((w) => w.category === c).length]));
  const totalImages = designWorks.reduce((n, w) => n + w.images.length, 0);
  const chips = [`<button class="chip" type="button" data-filter="all" aria-pressed="true">All <sup>${designWorks.length}</sup></button>`]
    .concat(designCategories.map((c) => `<button class="chip${counts[c] ? '' : ' is-empty'}" type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)} <sup>${counts[c] || 'soon'}</sup></button>`))
    .join('');
  return room('design', `
    ${hero('design', `<div class="room__stats" data-hero><div><b>${designWorks.length}</b><span>Projects</span></div><div><b>${totalImages}</b><span>Pieces</span></div><div><b>${designCategories.filter((c) => counts[c]).length}</b><span>Categories</span></div></div>`)}
    <div class="room__body">
      <section class="section" aria-labelledby="design-gallery-title">
        <div class="section__head">
          <h3 class="section__title" id="design-gallery-title" data-reveal>Selected graphic work</h3>
          <p class="section__lede" data-reveal>Filter by category, then open any piece to see it larger. Multi-page work — carousels, series and brochures — opens as a sequence.</p>
        </div>
        <div class="filters" role="group" aria-label="Filter by category" data-reveal>${chips}</div>
        <div class="gallery" id="gallery" aria-live="polite">
          ${designWorks.map(workCard).join('')}
          <div class="gallery__empty" hidden>${slot('No work in this category yet', 'Placeholder — add it in js/projects.js')}</div>
        </div>
      </section>
      ${nextRoom('design')}
    </div>`);
}

/* ------------------------------------------------------------ UI/UX lab */
function caseVisual(p) {
  if (p.screens.length) {
    const pick = [p.screens.find((s) => /dashboard/i.test(s.src)) || p.screens[0], p.screens.find((s) => /materi\./.test(s.src)) || p.screens[1], p.screens.find((s) => /kuis/.test(s.src)) || p.screens[2]].filter(Boolean);
    return `<div class="phone-stack">${pick.map((s) => `<div class="phone" data-parallax><img src="${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div>`).join('')}</div>`;
  }
  return `<div class="laptop" data-parallax><div class="laptop__screen"><div class="skel"><i></i><i></i><div class="skel__main"><i></i><i></i><i></i><i></i></div><span class="skel__tag">Figma screens — coming soon</span></div></div><div class="laptop__base"></div></div>`;
}

function renderUiux() {
  return room('uiux', `
    ${hero('uiux', `<div class="room__stats" data-hero><div><b>${pad(uiuxProjects.length)}</b><span>Products</span></div><div><b>${uiuxProjects.reduce((n, p) => n + p.features.length, 0)}</b><span>Features designed</span></div></div>`)}
    <div class="room__body">
      <section class="section lab-grid" aria-label="UI/UX projects">
        ${uiuxProjects.map((p, i) => `
        <article class="case" data-case="${p.id}">
          <div class="case__visual" data-reveal>${caseVisual(p)}</div>
          <div class="case__info">
            <p class="case__num" aria-hidden="true" data-reveal>${pad(i + 1)}</p>
            <h3 class="case__title" data-reveal>${esc(p.title)}</h3>
            <p class="case__kicker" data-reveal>${esc(p.kicker)}</p>
            <p class="case__summary" data-reveal>${esc(p.summary)}</p>
            <div class="case__meta" data-reveal>${status(p.status, p.statusNote)}<span class="tag">${esc(p.platform)}</span></div>
            <div data-reveal>${tags(p.features.map((f) => f.name))}</div>
            <div class="case__actions" data-reveal>
              <a class="btn btn--primary magnetic" href="#/uiux/${p.id}" data-cursor="Open"><span class="btn__label">Open case study</span><span class="btn__icon" aria-hidden="true">→</span></a>
              ${p.prototype ? `<a class="btn btn--ghost" href="${esc(p.prototype)}" target="_blank" rel="noopener">Figma prototype ↗</a>` : ''}
            </div>
          </div>
        </article>`).join('')}
      </section>
      ${nextRoom('uiux')}
    </div>`);
}

/* ------------------------------------------------------------ development */
function devVisual(p) {
  const desk = p.screens.filter((s) => s.device === 'desktop');
  const mob = p.screens.filter((s) => s.device === 'mobile');
  const url = p.link ? p.link.replace(/^https?:\/\//, '') : `${p.id}.local`;
  const main = desk[0] || null;
  const view = main ? `<img src="${main.src}" alt="${esc(main.alt)}" loading="lazy" decoding="async">`
    : mob[0] ? `<div class="slot" style="background:none">${''}</div>`
    : slot(p.screenSlots[0] || 'Screenshot', 'Screenshot slot');
  const float = (desk.length && mob[0]) ? `<div class="panel__float"><img src="${mob[0].src}" alt="${esc(mob[0].alt)}" loading="lazy" decoding="async"></div>` : '';
  if (!desk.length && mob.length) {
    return `<div class="panel" data-tilt><div class="phone-stack" style="height:clamp(380px,40vw,520px)">${mob.slice(0, 3).map((s) => `<div class="phone"><img src="${s.src}" alt="${esc(s.alt)}" loading="lazy" decoding="async"></div>`).join('')}</div></div>`;
  }
  return `<div class="panel" data-tilt><div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span class="browser__url">${esc(url)}</span></div><div class="browser__view">${view}</div></div>${float}</div>`;
}

function renderDev() {
  const real = devProjects.filter((p) => !p.placeholder);
  return room('dev', `
    ${hero('dev', `<div class="room__stats" data-hero><div><b>${pad(real.length)}</b><span>Builds</span></div><div><b>${pad(new Set(devProjects.flatMap((p) => p.tech)).size)}</b><span>Technologies</span></div></div>`)}
    <div class="room__body">
      <section class="section" aria-labelledby="dev-title">
        <div class="section__head">
          <h3 class="section__title" id="dev-title" data-reveal>Floating screens</h3>
          <p class="section__lede" data-reveal>Websites and applications I have built. Each panel opens into the full project: features, technology, role and status.</p>
        </div>
        <div class="dev-list">
          ${devProjects.map((p, i) => `
          <article class="dev-item">
            <div class="dev-item__visual" data-reveal>${devVisual(p)}</div>
            <div class="dev-item__info">
              <p class="mono" style="color:var(--text-3)" data-reveal>${pad(i + 1)} / ${pad(devProjects.length)}</p>
              <h3 class="dev-item__title" data-reveal>${esc(p.title)}</h3>
              <p class="dev-item__kicker" data-reveal>${esc(p.kicker)}</p>
              <p class="dev-item__summary" data-reveal>${esc(p.summary)}</p>
              <div class="case__meta" data-reveal>${status(p.status)}</div>
              <div data-reveal>${tags(p.tech)}</div>
              <div class="dev-item__actions" data-reveal>
                <a class="btn btn--primary magnetic" href="#/dev/${p.id}" data-cursor="Open"><span class="btn__label">${p.placeholder ? 'View slot' : 'Project details'}</span><span class="btn__icon" aria-hidden="true">→</span></a>
                ${p.link ? `<a class="btn btn--ghost" href="${esc(p.link)}" target="_blank" rel="noopener">Live site ↗</a>` : ''}
                ${p.repo ? `<a class="btn btn--ghost" href="${esc(p.repo)}" target="_blank" rel="noopener">Repository ↗</a>` : ''}
              </div>
            </div>
          </article>`).join('')}
        </div>
      </section>
      ${nextRoom('dev')}
    </div>`);
}

/* ------------------------------------------------------------ about (+ skills, experience) */
function renderAbout() {
  const photo = profile.photo
    ? `<img src="${profile.photo}" alt="Portrait of ${esc(profile.name)}" loading="lazy">`
    : `<span class="profile-card__mono" aria-hidden="true">${esc(profile.monogram)}</span><span class="profile-card__note mono">Photo placeholder — set profile.photo</span>`;
  return room('about', `
    ${hero('about')}
    <div class="room__body">
      <section class="section" id="about-profile" aria-labelledby="about-profile-title">
        <h3 class="sr-only" id="about-profile-title">Profile</h3>
        <div class="about-grid">
          <aside class="profile-card" data-reveal>
            <div class="profile-card__photo">${photo}</div>
            <dl class="facts">
              <dt>Name</dt><dd>${esc(profile.name)}</dd>
              <dt>Role</dt><dd>${esc(profile.role)}</dd>
              <dt>Based in</dt><dd>${esc(profile.location)}</dd>
              <dt>Education</dt><dd>SMK Negeri 1 Cibinong — Multimedia</dd>
            </dl>
          </aside>
          <div>
            <div class="about-text">${profile.intro.map((p) => `<p data-reveal>${esc(p)}</p>`).join('')}</div>
            <h4 class="sub-title" data-reveal>Professional interests</h4>
            <ul class="interest-list">${profile.interests.map((t) => `<li data-reveal>${esc(t)}</li>`).join('')}</ul>
            <h4 class="sub-title" data-reveal>How I work</h4>
            <ol class="approach">${profile.approach.map((a, i) => `<li data-reveal><span class="mono">${pad(i + 1)}</span><b>${esc(a.title)}</b><p>${esc(a.text)}</p></li>`).join('')}</ol>
          </div>
        </div>
      </section>

      <section class="section" id="skills" aria-labelledby="skills-title">
        <div class="section__head">
          <h3 class="section__title" id="skills-title" tabindex="-1" data-reveal>Skills &amp; expertise</h3>
          <p class="section__lede" data-reveal>Four disciplines that overlap in most projects — described by what I actually do with them, not by percentages.</p>
        </div>
        <div class="skill-cards">${skills.map((s, i) => `
          <article class="skill-card" data-reveal>
            <span class="skill-card__num">${pad(i + 1)}</span>
            <h4>${esc(s.title)}</h4>
            <p>${esc(s.text)}</p>
            ${tags(s.tools)}
          </article>`).join('')}
        </div>
        <h4 class="sub-title" data-reveal>05 — Tools &amp; software</h4>
        <ul class="tools-grid" data-reveal>${tools.map((t) => `<li class="tool">${esc(t.name)}<span>${esc(t.group)}</span></li>`).join('')}</ul>
      </section>

      <section class="section" id="experience" aria-labelledby="exp-title">
        <div class="section__head">
          <h3 class="section__title" id="exp-title" tabindex="-1" data-reveal>Experience &amp; education</h3>
          <p class="section__lede" data-reveal>In chronological order.</p>
        </div>
        <ol class="timeline"><span class="timeline__progress" aria-hidden="true"></span>${timeline.map((t) => `
          <li class="tl-item" data-reveal>
            <p class="tl-item__period">${esc(t.period)}<span class="tl-item__type mono">${esc(t.type)}</span></p>
            <div><h4>${esc(t.title)}</h4><p class="tl-item__sub">${esc(t.subtitle)}</p><ul>${t.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul></div>
          </li>`).join('')}
        </ol>
        <h4 class="sub-title" data-reveal>Certificates &amp; programmes</h4>
        <ul class="cert-list">${certificates.map((c) => `<li data-reveal><span class="mono">${esc(c.date)}</span><b>${esc(c.title)}</b><span>${esc(c.issuer)}</span></li>`).join('')}</ul>
      </section>
      ${nextRoom('about')}
    </div>`);
}

/* ------------------------------------------------------------ contact */
function renderContact() {
  const lines = [
    { k: 'Email', v: profile.email, href: mailto() },
    { k: 'WhatsApp', v: profile.whatsappDisplay, href: waLink('Hi Ikrom, I saw your portfolio and would like to talk about a project.') },
    profile.linkedin && { k: 'LinkedIn', v: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin },
    profile.github && { k: 'GitHub', v: profile.github.replace(/^https?:\/\/(www\.)?/, ''), href: profile.github },
    profile.behance && { k: 'Behance', v: profile.behance.replace(/^https?:\/\/(www\.)?/, ''), href: profile.behance },
    { k: 'Based in', v: profile.location },
  ].filter(Boolean);
  return room('contact', `
    <header class="contact-hero">
      <div class="signal" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
      <p class="eyebrow mono" data-hero>05 — Contact</p>
      <h2 class="contact-hero__title" id="room-contact-title" tabindex="-1">${splitTitle(['Let’s', 'work'])}<br>${splitTitle(['together'])}<em class="w"><span>.</span></em></h2>
      <p class="room__lede" data-hero>Have a brand, a product or a website in mind? I’m open to freelance projects, collaborations and creative roles.</p>
      <div class="contact-actions" data-hero>
        <a class="btn btn--primary magnetic" href="${mailto('Project inquiry — via portfolio')}"><span class="btn__label">Let’s work together</span><span class="btn__icon" aria-hidden="true">→</span></a>
        <a class="btn btn--ghost" href="${mailto()}">Send an email</a>
        <a class="btn btn--ghost" href="${profile.cv}" download>Download CV</a>
        <a class="btn btn--ghost" href="${waLink('Hi Ikrom, I saw your portfolio.')}" target="_blank" rel="noopener">WhatsApp ↗</a>
      </div>
    </header>
    <div class="room__body" style="padding-top:0">
      <div class="contact-grid">${lines.map((l) => l.href
        ? `<a class="contact-line" href="${esc(l.href)}"${l.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''} data-reveal><span class="mono">${esc(l.k)}</span><b>${esc(l.v)}</b></a>`
        : `<div class="contact-line" data-reveal><span class="mono">${esc(l.k)}</span><b>${esc(l.v)}</b></div>`).join('')}
      </div>
      <footer class="site-foot mono">
        <span>&copy; 2026 ${esc(profile.name)}</span>
        <span>${esc(profile.tagline)}</span>
        <a href="#/">↑ Back to Main Universe</a>
      </footer>
    </div>`);
}

/* ------------------------------------------------------------ portfolio index */
function renderWork() {
  let n = 0;
  const row = (href, title, area, cat, st, preview, attrs = '') => `
    <a class="work-row" href="${href}" ${attrs} data-preview="${preview || ''}" data-reveal>
      <span class="work-row__num">${pad(++n)}</span>
      <span class="work-row__title">${esc(title)}</span>
      <span class="work-row__area">${esc(area)}</span>
      <span class="work-row__cat">${esc(cat)}</span>
      ${st}
    </a>`;
  const group = (title, id, rows) => `<div class="work-group"><div class="work-group__head"><h4>${esc(title)}</h4><a class="link-arrow" href="#/${id}">Enter sector</a></div><div class="work-list">${rows}</div></div>`;
  return room('work', `
    ${hero('work', `<div class="room__stats" data-hero><div><b>${designWorks.length + uiuxProjects.length + devProjects.length}</b><span>Entries</span></div><div><b>03</b><span>Sectors</span></div></div>`)}
    <div class="room__body">
      <section class="section" aria-label="All projects">
        ${group('UI/UX Design Lab', 'uiux', uiuxProjects.map((p) => row(`#/uiux/${p.id}`, p.title, 'UI/UX', p.kicker, status(p.status), p.screens[0]?.src)).join(''))}
        ${group('Development Space', 'dev', devProjects.map((p) => row(`#/dev/${p.id}`, p.title, 'Development', p.kicker, status(p.status), p.screens[0]?.src)).join(''))}
        ${group('Creative Design Gallery', 'design', designWorks.map((w) => row(`#/design`, w.title, 'Graphic design', w.category, `<span class="status" data-tone="ok">${w.images.length} piece${w.images.length > 1 ? 's' : ''}</span>`, w.images[0].sm, `data-open-work="${w.id}"`)).join(''))}
      </section>
      <footer class="room__next"><a class="next-link" href="#/contact"><span class="mono">Like what you see?</span><b>Get in touch →</b></a><a class="btn btn--ghost" href="#/">← Back to Main Universe</a></footer>
    </div>`);
}

/* ------------------------------------------------------------ case studies */
function csSection(num, label, body) {
  return `<section class="cs-section"><p class="cs-section__label"><span>${num}</span>${esc(label)}</p><div class="cs-section__body">${body}</div></section>`;
}

export function renderCaseStudy(area, id) {
  const list = area === 'uiux' ? uiuxProjects : devProjects;
  const i = list.findIndex((p) => p.id === id);
  if (i < 0) return null;
  const p = list[i];
  const next = list[(i + 1) % list.length];
  let k = 0; const num = () => pad(++k);
  const s = [];

  if (area === 'uiux') {
    s.push(csSection(num(), 'Overview', `<p>${esc(p.summary)}</p>`));
    s.push(csSection(num(), 'Goal', p.goal ? `<p>${esc(p.goal)}</p>` : slot('Project goal', 'To be added', true)));
    s.push(csSection(num(), 'Problem', p.problem ? `<p>${esc(p.problem)}</p>` : slot('Problem statement — what users struggled with before this product', 'To be added', true)));
    s.push(csSection(num(), 'Design process', p.process ? `<ol class="cs-list">${p.process.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : slot('Research, user flow, wireframe, UI and prototype steps', 'To be added', true)));
    s.push(csSection(num(), 'User flow', Array.isArray(p.userFlow) ? `<ol class="cs-flow">${p.userFlow.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : p.userFlow ? `<img src="${p.userFlow}" alt="${esc(p.title)} user flow" loading="lazy">` : slot('User flow diagram', 'Image slot', true)));
    s.push(csSection(num(), 'Features', `<ul class="cs-features">${p.features.map((f) => `<li><b>${esc(f.name)}</b><p>${esc(f.text)}</p></li>`).join('')}</ul>`));
    s.push(csSection(num(), 'Wireframes', p.wireframes.length ? `<div class="cs-screens">${p.wireframes.map((w) => `<img src="${w}" alt="Wireframe" loading="lazy">`).join('')}</div>` : slot('Low-fidelity wireframes', 'Image slot', true)));
    s.push(csSection(num(), 'UI design', p.screens.length
      ? `<div class="cs-screens">${p.screens.map((sc, j) => `<button class="cs-screen" type="button" data-shot="${j}" data-cursor="View"><div class="cs-screen__img"><img src="${sc.src}" alt="${esc(sc.alt)}" loading="lazy" decoding="async"></div><figcaption>${esc(sc.caption)}</figcaption></button>`).join('')}</div>${p.figmaNote ? `<p class="mono" style="margin-top:1.5rem;color:var(--text-3)">${esc(p.figmaNote)}</p>` : ''}`
      : `<div class="cs-slots">${p.screenSlots.map((x) => slot(x, 'Figma screen')).join('')}</div>`));
    s.push(csSection(num(), 'Prototype', p.prototype ? `<a class="btn btn--primary" href="${esc(p.prototype)}" target="_blank" rel="noopener">Open Figma prototype ↗</a>` : slot('Figma prototype link', 'To be added', true)));
  } else {
    s.push(csSection(num(), 'Description', `<p>${esc(p.summary)}</p>`));
    s.push(csSection(num(), 'Features', p.features ? `<ul class="cs-list">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : slot('Feature list', 'To be added', true)));
    s.push(csSection(num(), 'Screenshots', p.screens.length
      ? `<div class="cs-screens ${p.screens.some((x) => x.device === 'desktop') ? 'cs-screens--desk' : ''}">${p.screens.map((sc, j) => `<button class="cs-screen" type="button" data-shot="${j}" data-cursor="View"><div class="cs-screen__img"><img src="${sc.src}" alt="${esc(sc.alt)}" loading="lazy" decoding="async"></div><figcaption>${esc(sc.alt.split('—').pop().trim())} · ${esc(sc.device)}</figcaption></button>`).join('')}</div>`
      : `<div class="cs-slots">${p.screenSlots.map((x) => slot(x, 'Screenshot slot')).join('')}</div>`));
    s.push(csSection(num(), 'Result', p.result ? `<p>${esc(p.result)}</p>` : slot('Outcome of the project', 'To be added', true)));
    s.push(csSection(num(), 'Links', (p.link || p.repo)
      ? `<div class="case__actions" style="margin:0">${p.link ? `<a class="btn btn--primary" href="${esc(p.link)}" target="_blank" rel="noopener">Visit website ↗</a>` : ''}${p.repo ? `<a class="btn btn--ghost" href="${esc(p.repo)}" target="_blank" rel="noopener">Repository ↗</a>` : ''}</div>`
      : slot('Live website or repository link', 'Not available yet', true)));
    if (p.related) s.push(csSection(num(), 'Related', `<a class="link-arrow" href="#/${p.related}">See the UI/UX case study</a>`));
  }

  const crumbArea = area === 'uiux' ? SECTORS.uiux.label : SECTORS.dev.label;
  const html = `
    <header class="cs-hero">
      <p class="cs-hero__kicker" data-cs>${esc(p.kicker)}</p>
      <h2 class="cs-hero__title" id="detail-title" tabindex="-1">${splitTitle(p.title.split(' — ')[0].split(' '))}</h2>
      <p class="cs-hero__summary" data-cs>${esc(p.title.includes(' — ') ? p.title.split(' — ')[1] : '')}</p>
      <dl class="cs-meta" data-cs>
        <div><dt>Status</dt><dd>${status(p.status, p.statusNote)}${p.statusNote ? `<p style="margin-top:.5rem;color:var(--text-3);font-size:.85rem">${esc(p.statusNote)}</p>` : ''}</dd></div>
        <div><dt>My role</dt><dd>${p.role ? esc(p.role) : '<span style="color:var(--text-3)">To be added</span>'}</dd></div>
        <div><dt>${area === 'uiux' ? 'Tools' : 'Technology'}</dt><dd>${tags(area === 'uiux' ? p.tools : p.tech)}</dd></div>
        ${p.platform ? `<div><dt>Platform</dt><dd>${esc(p.platform)}</dd></div>` : ''}
      </dl>
    </header>
    ${s.join('')}
    <footer class="cs-next">
      <a class="next-link" href="#/${area}/${next.id}"><span class="mono">Next project</span><b>${esc(next.title.split(' — ')[0])} →</b></a>
      <a class="btn btn--ghost" href="#/${area}">← Back to ${esc(crumbArea)}</a>
    </footer>`;
  return { html, project: p, crumb: `${crumbArea} / ${p.title.split(' — ')[0]}` };
}

/* ------------------------------------------------------------ public */
export function renderRooms(container) {
  container.innerHTML = renderDesign() + renderUiux() + renderDev() + renderAbout() + renderContact() + renderWork();
}

export function renderPortalUI(labelsEl, mapEl) {
  labelsEl.innerHTML = PORTAL_ORDER.map((id) => {
    const s = SECTORS[id];
    return `<a class="portal-label" role="listitem" href="#/${id}" data-portal="${id}" data-cursor="Enter"><span class="portal-label__num">${s.num}</span><span><span class="portal-label__name">${esc(s.name)}</span> <span class="portal-label__sub">${esc(s.sub)}</span></span></a>`;
  }).join('');
  mapEl.innerHTML = PORTAL_ORDER.map((id) => `<li><button type="button" data-map="${id}" aria-label="Focus ${esc(SECTORS[id].name)}"><span class="map-label" aria-hidden="true">${esc(SECTORS[id].name)}</span>${SECTORS[id].num}</button></li>`).join('');
}

export function findWork(id) { return designWorks.find((w) => w.id === id); }
export function getProject(area, id) { return (area === 'uiux' ? uiuxProjects : devProjects).find((p) => p.id === id); }
export { profile };
