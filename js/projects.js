/* =========================================================================
   CONTENT DATA — edit this file to update the portfolio.
   -------------------------------------------------------------------------
   • Images live in /assets/images/... (WebP). Each gallery image has a small
     version (-sm.webp, ~720px) for cards and a large one (-lg.webp) for the
     lightbox. See README.md → "Adding work".
   • Status values: 'completed' | 'prototype' | 'concept' | 'in-progress' | 'tbc'
     ('tbc' = to be confirmed — shown honestly on the site until you set it).
   • Any field set to null / '' is hidden, or rendered as a clearly marked
     placeholder slot where the layout needs it.
   ========================================================================= */

export const STATUS = {
  completed:    { label: 'Completed',       tone: 'ok' },
  prototype:    { label: 'Prototype',       tone: 'info' },
  concept:      { label: 'Concept',         tone: 'info' },
  'in-progress':{ label: 'In progress',     tone: 'warn' },
  tbc:          { label: 'Status to be confirmed', tone: 'muted' },
};

export const profile = {
  name: 'Ikrom Muzadi',
  shortName: 'Ikrom',
  monogram: 'IM',
  role: 'Creative Designer & Developer',
  tagline: 'Turning Ideas Into Creative Digital Experiences.',
  location: 'Bogor, West Java, Indonesia',
  photo: null, // e.g. 'assets/images/about/profile.webp' — placeholder is shown while null
  email: 'ikrommuzadi05@gmail.com',
  whatsapp: '6287762337692',          // international format, digits only
  whatsappDisplay: '+62 877 6233 7692',
  linkedin: '',                        // e.g. 'https://www.linkedin.com/in/your-handle'
  github: '',                          // e.g. 'https://github.com/your-handle'
  behance: '',                         // e.g. 'https://www.behance.net/your-handle'
  instagram: '',
  cv: 'assets/docs/CV-Ikrom-Muzadi.pdf',
  intro: [
    'I’m Ikrom Muzadi, a creative designer and developer based in Bogor, West Java. I studied Multimedia at SMK Negeri 1 Cibinong, then sharpened my craft through an internship at PT ASEANBAY and a three-month graphic design training program organised by DISNAKER.',
    'My work moves between graphic design, UI/UX and web development — posters, social media content, brochures and YouTube thumbnails on one side; interfaces and websites on the other. Working across both lets me take an idea from the first visual direction to something people can actually open, click and use.',
  ],
  interests: [
    'UI/UX design for web and mobile products',
    'Interactive, motion-driven websites',
    'Brand and visual communication',
    'Video and digital content creation',
  ],
  approach: [
    { title: 'Read the brief', text: 'Start from the goal, the audience and the message — what the work has to achieve before how it should look.' },
    { title: 'Find the direction', text: 'Explore composition, typography and colour until one direction clearly fits the brief.' },
    { title: 'Build it properly', text: 'Turn the direction into real files — print-ready designs, Figma screens or working code.' },
    { title: 'Refine & deliver', text: 'Review, adjust with feedback, and hand over work that is ready to publish.' },
  ],
};

/* ---------------------------------------------------------------- SKILLS */
export const skills = [
  {
    id: 'graphic', title: 'Graphic Design',
    text: 'Posters, social media feeds and carousels, brochures and menus, banners, promotional materials and photo manipulation — bitmap work in Photoshop, vector work in Illustrator, fast layouts in Canva.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
  },
  {
    id: 'uiux', title: 'UI/UX Design',
    text: 'Planning user flows, wireframing and designing interfaces for web and mobile, then linking screens into clickable prototypes.',
    tools: ['Figma'],
  },
  {
    id: 'web', title: 'Web Development',
    text: 'Building and maintaining websites — landing pages and company profiles in WordPress, hand-coded front-ends in HTML, CSS and JavaScript, and server-side basics with PHP, Laravel and MySQL.',
    tools: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'WordPress', 'MySQL', 'Visual Studio Code'],
  },
  {
    id: 'multimedia', title: 'Multimedia',
    text: 'Video editing in cinematic and kinetic-typography styles, YouTube thumbnails and digital invitations — content made for screens and social platforms.',
    tools: ['Adobe Premiere Pro', 'CapCut'],
  },
];

export const tools = [
  { name: 'Adobe Photoshop', group: 'Design' },
  { name: 'Adobe Illustrator', group: 'Design' },
  { name: 'Canva', group: 'Design' },
  { name: 'Figma', group: 'UI/UX' },
  { name: 'HTML', group: 'Code' },
  { name: 'CSS', group: 'Code' },
  { name: 'JavaScript', group: 'Code' },
  { name: 'PHP', group: 'Code' },
  { name: 'Laravel', group: 'Code' },
  { name: 'WordPress', group: 'Code' },
  { name: 'MySQL', group: 'Data' },
  { name: 'Visual Studio Code', group: 'Code' },
  { name: 'Adobe Premiere Pro', group: 'Video' },
  { name: 'CapCut', group: 'Video' },
];

/* ------------------------------------------------- EXPERIENCE & EDUCATION
   Chronological. Dates are taken from the CV. */
export const timeline = [
  {
    period: '2020 — 2023', type: 'Education',
    title: 'SMK Negeri 1 Cibinong',
    subtitle: 'Vocational High School · Multimedia Department',
    points: [
      'Concentration in Multimedia.',
      'National competency certificate (BNSP) in Multimedia — Indonesian National Qualification Framework Level II.',
      'Final grade average: 83.71.',
    ],
  },
  {
    period: 'Jul 2022 — Oct 2022', type: 'Internship',
    title: 'PT ASEANBAY',
    subtitle: 'Internship · Graphic Design & Web Development (Digital Marketing)',
    points: [
      'Designed digital flyers and posters aligned with the marketing target audience.',
      'Managed and monitored the sales website.',
      'Wrote product description articles for marketing.',
    ],
  },
  {
    period: 'May 2023 — Jun 2023', type: 'Training',
    title: 'Graphic Design Training Program — DISNAKER',
    subtitle: 'Three-month program by the Department of Manpower (Vocational Training Center)',
    points: [
      'Composition and typography for stronger layouts.',
      'Illustration and drawing practice.',
      'Interpreting design briefs to support client needs.',
    ],
  },
  {
    period: 'Aug 2023 — Oct 2024', type: 'Freelance',
    title: 'Freelance Multimedia Specialist',
    subtitle: 'Independent',
    points: [
      'Graphic design services — posters, banners, flyers and more.',
      'Landing page website creation.',
      'Logos and illustrations to client preferences.',
      'Video edits in cinematic and typography styles; digital wedding invitations.',
    ],
  },
];

export const certificates = [
  { date: 'May 2023', title: 'Competency Certificate — Multimedia Services (KKNI Level II)', issuer: 'BNSP · LSP SMK Negeri 1 Cibinong' },
  { date: 'Aug 2023', title: 'Competency Certificate — Junior Graphic Designer', issuer: 'BNSP · LSP BBPLK Bekasi' },
  { date: 'Oct 2025', title: 'Seminar Wajib Entrepreneur — participant', issuer: 'BSI Entrepreneur Center, Universitas BSI' },
  { date: 'Dec 2025', title: 'Sekolah Pasar Modal — participant', issuer: 'Phillip Sekuritas Indonesia' },
  { date: 'Jun 2026', title: 'Workshop UI/UX — From Idea to Interface', issuer: 'HIMSI Universitas BSI, Kampus Kota Bogor' },
  { date: 'Jun 2026', title: 'Industry Proficiency Test — Database Systems (result: Expert, 14 JP)', issuer: 'PT Iner Corp Indonesia' },
  { date: 'Aug 2026', title: 'Barak Jurnalistik 2026 — participant', issuer: 'Radar Bogor' },
];

/* -------------------------------------------------------- CREATIVE DESIGN */
export const designCategories = [
  'Logo Design',
  'Brand Identity',
  'Social Media Design',
  'Poster Design',
  'Advertising Design',
  'Photo Manipulation',
  'Promotional Materials',
  'YouTube Thumbnail',
];

const img = (base, alt, ratio) => ({
  sm: `assets/images/design/${base}-sm.webp`,
  lg: `assets/images/design/${base}-lg.webp`,
  alt, ratio,
});

export const designWorks = [
  {
    id: 'beragam-kita-berdaya',
    title: 'Beragam Kita Berdaya',
    category: 'Poster Design',
    year: null,
    text: 'Illustrated poster series on unity in diversity — a crowd of students with different backgrounds moving toward one future. The series includes the main poster, a framed presentation version and a concept card explaining the idea.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    images: [
      img('poster-beragam-1', 'Poster “Beragam Kita Berdaya” with illustrated students and the line “Berbeda warna, satu tujuan dan masa depan”', 0.707),
      img('poster-beragam-2', 'Presentation version of the “Beragam Kita Berdaya” poster', 0.707),
      img('poster-beragam-3', 'Concept card describing the main idea of the poster', 0.707),
    ],
  },
  {
    id: 'canva-pro-tips',
    title: 'Rahasia Desain Canva Profesional',
    category: 'Social Media Design',
    year: null,
    text: 'Six-slide educational Instagram carousel with practical tips for making Canva designs look professional — colour palettes, white space, mockups and type pairing — built around a classical-statue collage style.',
    tools: ['Canva', 'Adobe Photoshop'],
    images: [1, 2, 3, 4, 5, 6].map((n) => img(`feed-canva-${n}`, `Instagram carousel slide ${n} of 6 — Canva design tips`, 0.8)),
  },
  {
    id: 'pc-review-thumbnails',
    title: 'PC Hardware Review Thumbnails',
    category: 'YouTube Thumbnail',
    year: null,
    text: 'A set of YouTube thumbnails for PC hardware reviews and build videos — cases, PSUs, RAM and webcams. Bold condensed type, high-contrast product cut-outs and clear hooks readable at small sizes.',
    tools: ['Adobe Photoshop'],
    images: [
      ['thumb-01', 'Review Casing M-ATX — Tecware VX Trinity M2'],
      ['thumb-02', 'Review casing Tecware Neo M3'],
      ['thumb-03', 'Casing Mesh Airflow — Tecware Fusion 3'],
      ['thumb-04', 'Apakah ini casing ODM?'],
      ['thumb-05', 'Tecware Neo M3 diisi ITX'],
      ['thumb-06', 'Tutorial upgrade VGA dari Ryzen seri G — before & after'],
      ['thumb-07', 'Review EMEET C60E 4K webcam'],
      ['thumb-08', 'Mari jajal PSU Aero Bronze 650W'],
      ['thumb-09', 'Aerocool Tern Mini'],
      ['thumb-10', 'RAM lagi mahal'],
      ['thumb-11', 'Tecware VX Trinity M2 Segotep F14'],
      ['thumb-12', 'Rakit 16.6 juta tanpa VGA'],
      ['thumb-13', 'Part yang cocok untuk PC mini ITX'],
    ].map(([b, t]) => img(b, `YouTube thumbnail — ${t}`, 1.778)),
  },
  {
    id: 'krezz-brochure',
    title: 'Krezz Premium Stik — Brochure & Menu',
    category: 'Promotional Materials',
    year: null,
    text: 'Tri-fold brochure for a snack brand: about, vision & mission, contact details and a full price menu, using warm product photography against a dark board.',
    tools: ['Adobe Photoshop', 'Canva'],
    images: [
      img('brosur-krezz-1', 'Krezz brochure outer side — about, contact and cover', 1.414),
      img('brosur-krezz-2', 'Krezz brochure inner side — vision, mission and menu', 1.414),
    ],
  },
  {
    id: 'petarung-banner',
    title: 'Petarung Baja dari Timur',
    category: 'Advertising Design',
    year: null,
    text: 'Large-format event banner with a cinematic, metallic title treatment and layered military imagery.',
    tools: ['Adobe Photoshop'],
    images: [img('banner-petarung', 'Wide banner “Petarung Baja dari Timur”', 2.5)],
  },
  {
    id: 'safety-week-2023',
    title: 'Agenda Safety Week 2023',
    category: 'Poster Design',
    year: '2023',
    text: 'Event agenda poster for an industrial safety week — illustrated safety officers, a plant illustration and a colour-coded programme for each unit, finished with the event’s safety slogans.',
    tools: ['Adobe Illustrator', 'Adobe Photoshop'],
    images: [img('safety-week', 'Poster “Agenda Safety Week 2023” with the programme for each unit', 0.667)],
  },
  {
    id: 'mlbb-tournament',
    title: 'Lonestar MLBB Tournament',
    category: 'Poster Design',
    year: '2025',
    text: 'Esports tournament poster with neon gradients, character art and a clear information hierarchy: prize pool, registration fee, date, slots and payment partners.',
    tools: ['Adobe Photoshop'],
    images: [img('mlbb-tournament', 'Mobile Legends “Lonestar” tournament poster with prize pool and registration details', 1)],
  },
  {
    id: 'sumringah-dimsum',
    title: 'SumRingah Dimsum — Menu Promo',
    category: 'Advertising Design',
    year: null,
    text: 'Social ad for a dimsum brand: bold diagonal type, a top-down product shot and hand-drawn arrows pointing to each flavour, with the price as a speech-bubble callout.',
    tools: ['Adobe Photoshop'],
    images: [img('dimsum', 'Advertising design “Spesial Menu Dimsum” with flavour callouts and price', 0.8)],
  },
  {
    id: 'canva-premium',
    title: 'Canva Premium — Product Ad',
    category: 'Advertising Design',
    year: '2024',
    text: 'Promotional post for a digital product reseller with a themed phone mockup, a QR order area and contact details.',
    tools: ['Adobe Photoshop', 'Canva'],
    images: [img('canva-premium', 'Advertising design for Canva Premium with phone mockup and order QR code', 0.8)],
  },
  {
    id: 'jasa-desain-grafis',
    title: 'Jasa Desain Grafis — Service Promo',
    category: 'Promotional Materials',
    year: null,
    text: 'Self-promotion post for freelance graphic design services: service checklist, starting price and a phone mockup showing the Instagram portfolio.',
    tools: ['Adobe Photoshop'],
    images: [img('jasa-desain', 'Promotional post “Jasa Desain Grafis” listing design services', 0.8)],
  },
  {
    id: 'need-a-website',
    title: 'Need A Website? — Web Service Promo',
    category: 'Promotional Materials',
    year: null,
    text: 'Clean promotional post for a web development service, combining device mockups with a short list of value points and contact details.',
    tools: ['Adobe Photoshop'],
    images: [img('need-website', 'Promotional post “Need A Website?” with laptop mockup', 0.8)],
  },
  {
    id: 'aksi-nyata',
    title: 'Aksi Nyata Membangun Lingkungan',
    category: 'Social Media Design',
    year: '2025',
    text: 'Vertical social media cover for a community programme (gotong royong at neighbourhood level), with a torn-paper collage, date badge and location details.',
    tools: ['Canva', 'Adobe Photoshop'],
    images: [img('aksi-nyata', 'Vertical social media design “Aksi Nyata Membangun Lingkungan”', 0.5625)],
  },
  {
    id: 'bring-us-the-creativity',
    title: 'Bring Us The Creativity',
    category: 'Photo Manipulation',
    year: null,
    text: 'Photo manipulation framed inside a recreated Photoshop interface — a duplicated portrait, collage elements and script type, used as a personal creative post.',
    tools: ['Adobe Photoshop'],
    images: [img('bring-creativity', 'Photo manipulation “Bring Us The Creativity” inside a Photoshop interface frame', 0.8)],
  },
  {
    id: 'memorial-exhibition',
    title: 'Memorial Exhibition',
    category: 'Photo Manipulation',
    year: null,
    text: 'Photo manipulation that places personal photos inside ornate gallery frames in a museum room, plus a matching QR “exhibit” piece.',
    tools: ['Adobe Photoshop'],
    images: [
      img('memori-1', 'Photo manipulation — framed photos in a red museum room', 0.666),
      img('memori-2', 'Memorial Exhibition piece with a gold frame and QR code', 0.666),
    ],
  },
];

/* ------------------------------------------------------------ UI/UX LAB
   Fields marked `null` render as labelled placeholder slots until filled. */
export const uiuxProjects = [
  {
    id: 'classhub',
    title: 'CLASSHUB',
    kicker: 'Class Information & Project Management Hub',
    status: 'concept',
    platform: 'Web app',
    summary: 'A concept for one hub where a class keeps its information and its project-based-learning (PBL) work together: announcements on a class board, group and task management, and visible project progress.',
    goal: 'Bring class information, PBL group work, tasks and progress into a single place instead of several separate channels.',
    problem: null,
    role: 'UI/UX design',
    tools: ['Figma'],
    features: [
      { name: 'Dashboard', text: 'Overview of the class, upcoming tasks and project status.' },
      { name: 'Class Board', text: 'Shared space for class information and announcements.' },
      { name: 'PBL Hub', text: 'Workspace for project-based-learning assignments.' },
      { name: 'My Activity', text: 'A personal view of the user’s own tasks and activity.' },
      { name: 'Group management', text: 'Creating and organising project groups.' },
      { name: 'Task management', text: 'Assigning and tracking tasks inside a group.' },
      { name: 'Project progress', text: 'Progress of each project at a glance.' },
    ],
    process: null,       // e.g. ['Research: …', 'User flow: …', 'Wireframe: …', 'UI: …', 'Prototype: …']
    userFlow: null,      // image path, e.g. 'assets/images/ui-ux/classhub-flow.webp'
    wireframes: [],      // image paths
    screens: [],         // [{ src, alt, caption }] — Figma exports
    screenSlots: ['Dashboard', 'Class Board', 'PBL Hub', 'My Activity'],
    prototype: '',       // Figma prototype URL
  },
  {
    id: 'ngajiyuk',
    title: 'NgajiYuk',
    kicker: 'Islamic learning app for beginners',
    status: 'prototype',
    statusNote: 'Working mobile-first web prototype (PHP & MySQL), runs locally.',
    platform: 'Mobile-first web app',
    summary: 'A learning app that helps beginners study Islam step by step. Lessons are grouped into ten levels — from Syahadat, Wudhu and Salat to Iman, Akhlak, Thaharah, Sirah and Adab — and each lesson ends with a timed quiz that earns XP. XP unlocks the next level, so progress is always visible.',
    goal: 'Give beginners a simple, structured and encouraging path to learn the basics, with progress they can see.',
    problem: null,
    role: 'UI/UX design and front-end/back-end build',
    tools: ['Figma', 'HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    features: [
      { name: 'Onboarding', text: 'Splash screen, welcome screen, register, login and password recovery.' },
      { name: 'Home / Dashboard', text: 'Level badge, XP bar toward the next level, an unlock card and a guided feature tour.' },
      { name: 'Learning materials', text: '30 lessons in 10 levels, each opening into a short reading page.' },
      { name: 'Practice & quiz', text: 'Timed multiple-choice quizzes per lesson, each worth XP.' },
      { name: 'Learning progress', text: 'Level journey (“Fokus Belajar”) showing which lessons are active and the XP each one requires.' },
      { name: 'Daily tools', text: 'Prayer times, daily prayers (doa harian) with search, short surahs, and personal study notes.' },
      { name: 'Settings', text: 'Profile, dark/light theme and reminder preferences.' },
    ],
    process: null,
    userFlow: [
      'Splash', 'Welcome', 'Register / Login', 'Dashboard', 'Choose a lesson (Materi)', 'Read the lesson', 'Take the quiz', 'Earn XP', 'Unlock the next level',
    ],
    wireframes: [],
    screens: [
      ['index', 'Splash screen'], ['welcome', 'Welcome'], ['login', 'Login'], ['register', 'Register'],
      ['dashboard', 'Dashboard with level & XP'], ['materi', 'Lesson modules'], ['materi-isi', 'Lesson content'],
      ['latihan', 'Practice — quiz list'], ['kuis', 'Timed quiz'], ['perjalanan', 'Level journey'],
      ['jadwal-solat', 'Prayer times'], ['doa-harian', 'Daily prayers'], ['surat-pendek', 'Short surahs'],
      ['catatan', 'Study notes'], ['setting', 'Settings'],
    ].map(([f, c]) => ({ src: `assets/images/ui-ux/ngajiyuk-${f}.webp`, alt: `NgajiYuk — ${c} screen`, caption: c })),
    screenSlots: [],
    prototype: '',
    figmaNote: 'Screens above are captured from the working build. Add Figma frames and the prototype link when available.',
  },
];

/* ------------------------------------------------------ DEVELOPMENT SPACE */
export const devProjects = [
  {
    id: 'mining-company-profile',
    title: 'IUP-Exchange — Mining Company Profile',
    kicker: 'WordPress company profile website',
    status: 'tbc',        // set to 'completed' once confirmed (and add `link` if it is live)
    summary: 'Company profile website for IUP-Exchange, a mining asset monetisation and mediation firm in Indonesia. A one-page structure introduces the company, its commitment to transparency, featured products (IUP Brokerage, Commodities, Management Services), services and a contact form.',
    tech: ['WordPress', 'Astra theme', 'Elementor', 'Essential Addons', 'WPForms', 'GTranslate'],
    features: [
      'Hero with call-to-action and quick info cards (hours, support, service area, contact)',
      'Featured products with pricing highlights',
      'Services grid: investment & financing, legal & agreements, data & valuation, operations & field tech',
      'Contact form (WPForms) and an office location section',
      'English / Indonesian language switcher',
      'Responsive layout for desktop and mobile',
    ],
    role: null,           // e.g. 'Web developer — theme setup, page building, content'
    result: 'Full WordPress site (site files + database export). Screenshots captured from a local copy.',
    link: '',             // live URL if still online
    repo: '',
    screens: [
      { src: 'assets/images/dev/iup-desktop.webp', alt: 'IUP-Exchange website — desktop hero', device: 'desktop' },
      { src: 'assets/images/dev/iup-products.webp', alt: 'IUP-Exchange website — featured products', device: 'desktop' },
      { src: 'assets/images/dev/iup-services.webp', alt: 'IUP-Exchange website — services and contact form', device: 'desktop' },
      { src: 'assets/images/dev/iup-mobile.webp', alt: 'IUP-Exchange website — mobile hero', device: 'mobile' },
    ],
    screenSlots: [],
  },
  {
    id: 'ngajiyuk-web',
    title: 'NgajiYuk — Web App Build',
    kicker: 'PHP & MySQL learning app',
    status: 'prototype',
    summary: 'The working build of the NgajiYuk design: a mobile-first PHP application with user accounts, a MySQL database of lessons and quizzes, XP-based levelling and daily tools. See the UI/UX Lab case study for the screens and flow.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Register, login, logout and password recovery with hashed passwords',
      'Lessons and quiz questions stored in MySQL (30 lessons across 10 levels)',
      'Timed quizzes that award XP and update the user’s level',
      'Study notes saved per user (create / delete)',
      'Prayer times fetched from a public API',
      'Dark / light theme preference',
    ],
    role: null,
    result: 'Runs locally (PHP + MySQL).',
    link: '',
    repo: '',
    related: 'uiux/ngajiyuk',
    screens: [
      { src: 'assets/images/ui-ux/ngajiyuk-dashboard.webp', alt: 'NgajiYuk dashboard', device: 'mobile' },
      { src: 'assets/images/ui-ux/ngajiyuk-kuis.webp', alt: 'NgajiYuk quiz', device: 'mobile' },
      { src: 'assets/images/ui-ux/ngajiyuk-jadwal-solat.webp', alt: 'NgajiYuk prayer times', device: 'mobile' },
    ],
    screenSlots: [],
  },
  {
    id: 'detak-nasional',
    title: 'Detak Nasional — News Portal',
    kicker: 'WordPress news website',
    status: 'tbc',
    summary: 'A WordPress news portal project. The site files are available; screenshots and details will be added once the database export is available.',
    tech: ['WordPress', 'Elementor'],
    features: null, role: null, result: null, link: '', repo: '',
    screens: [], screenSlots: ['Desktop — Home', 'Article page'],
  },
  {
    id: 'bc-dkv-website',
    title: 'Business Center DKV Website',
    kicker: 'Design services & merchandise catalog',
    status: 'completed',
    summary: 'A static website for Business Center DKV, which offers design services and merchandise. It presents the business, its offers, a product list with a detail page for each product (t-shirt, hoodie, mug, tumbler, tote bag, keychain, photocard), the team and contact options. Built on a free Bootstrap template (BootstrapMade) and customised.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'AOS'],
    features: [
      'Landing page with about, offers, team and contact sections',
      'Product list with seven product detail pages',
      'Scroll reveal animations (AOS) and an image lightbox',
      'WhatsApp contact link',
      'Responsive layout',
    ],
    role: 'Design and front-end build (credited in the site footer)',
    result: 'Final static build (HTML/CSS/JS files).',
    link: '',
    repo: '',
    screens: [
      { src: 'assets/images/dev/bc-desktop.webp', alt: 'Business Center DKV website — desktop view of the hero', device: 'desktop' },
      { src: 'assets/images/dev/bc-products.webp', alt: 'Business Center DKV website — product list', device: 'desktop' },
      { src: 'assets/images/dev/bc-detail.webp', alt: 'Business Center DKV website — hoodie product detail page', device: 'desktop' },
    ],
    screenSlots: [],
  },
  {
    id: 'programming-projects',
    title: 'Programming Projects',
    kicker: 'Applications & exercises',
    status: 'tbc',
    placeholder: true,
    summary: 'Space for programming projects — add each one with a screenshot, a description of what it does and the technologies used.',
    tech: ['PHP', 'Laravel', 'JavaScript'],
    features: null, role: null, result: null, link: '', repo: '',
    screens: [], screenSlots: ['App screenshot', 'Program output'],
  },
  {
    id: 'database-projects',
    title: 'Database Projects',
    kicker: 'Schema design & queries',
    status: 'tbc',
    placeholder: true,
    summary: 'Space for database work — ERDs, table structures and queries. Related credential: Industry Proficiency Test in Database Systems (PT Iner Corp Indonesia, June 2026 — result: Expert).',
    tech: ['MySQL'],
    features: null, role: null, result: null, link: '', repo: '',
    screens: [], screenSlots: ['ERD', 'Table structure'],
  },
];
