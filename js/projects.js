/* =========================================================================
   DATA KONTEN — ubah file ini untuk memperbarui isi portofolio.
   -------------------------------------------------------------------------
   • Gambar ada di /assets/images/... (WebP). Gambar galeri punya versi kecil
     (-sm.webp, ±760px) untuk kartu dan versi besar (-lg.webp) untuk tampilan
     penuh. Lihat README.md → "Menambah karya desain".
   • status: 'completed' | 'prototype' | 'concept' | 'in-progress' | 'tbc'
     ('tbc' = belum dikonfirmasi → label status tidak ditampilkan).
   • Field yang null / kosong otomatis disembunyikan dari website.
   • icon: nama ikon dari js/icons.js (Lucide). tool: nama file di
     assets/icons/tools/ (tanpa .svg).
   ========================================================================= */

export const STATUS = {
  completed:    { label: 'Selesai',          tone: 'ok' },
  prototype:    { label: 'Prototipe',        tone: 'info' },
  concept:      { label: 'Konsep',           tone: 'info' },
  'in-progress':{ label: 'Sedang dikerjakan', tone: 'warn' },
  tbc:          null,
};

export const profile = {
  name: 'Ikrom Muzadi',
  monogram: 'IM',
  role: 'Creative Designer & Developer',
  roleId: 'Desainer Kreatif & Developer',
  tagline: 'Mengubah Ide Menjadi Pengalaman Digital yang Kreatif.',
  location: 'Bogor, Jawa Barat',
  photo: 'assets/images/about/profile.webp', // rasio 4:5
  email: 'ikrommuzadi05@gmail.com',
  whatsapp: '6287762337692',
  whatsappDisplay: '+62 877 6233 7692',
  linkedin: '',  // mis. 'https://www.linkedin.com/in/nama-anda'
  github: '',    // mis. 'https://github.com/nama-anda'
  behance: '',   // mis. 'https://www.behance.net/nama-anda'
  cv: 'assets/docs/CV-Ikrom-Muzadi.pdf',
  intro: [
    'Halo, saya Ikrom Muzadi — desainer kreatif dan developer dari Bogor, Jawa Barat. Saya lulusan SMK Negeri 1 Cibinong jurusan Multimedia, lalu mengasah kemampuan lewat magang di PT ASEANBAY dan pelatihan desain grafis selama tiga bulan dari DISNAKER.',
    'Pekerjaan saya ada di dua sisi: desain grafis — poster, konten media sosial, brosur, dan thumbnail YouTube — serta desain UI/UX dan pembuatan website. Karena menguasai keduanya, saya bisa membawa sebuah ide dari konsep visual pertama sampai menjadi produk digital yang benar-benar bisa dibuka dan dipakai.',
  ],
  interests: [
    { icon: 'smartphone', text: 'Desain UI/UX untuk web dan aplikasi' },
    { icon: 'sparkles', text: 'Website interaktif dengan animasi' },
    { icon: 'palette', text: 'Branding dan komunikasi visual' },
    { icon: 'video', text: 'Video dan konten digital' },
  ],
  approach: [
    { icon: 'file-search', title: 'Pahami kebutuhan', text: 'Mulai dari tujuan, target audiens, dan pesan yang ingin disampaikan.' },
    { icon: 'compass', title: 'Tentukan arah', text: 'Eksplorasi komposisi, tipografi, dan warna sampai ketemu yang paling pas.' },
    { icon: 'hammer', title: 'Kerjakan dengan rapi', text: 'Wujudkan jadi file siap cetak, layar Figma, atau kode yang berjalan.' },
    { icon: 'send', title: 'Revisi & serahkan', text: 'Sesuaikan dengan masukan, lalu serahkan hasil yang siap dipakai.' },
  ],
};

/* ---------------------------------------------------------------- KEAHLIAN */
export const skills = [
  {
    id: 'graphic', icon: 'palette', title: 'Desain Grafis',
    text: 'Poster, konten & carousel media sosial, brosur dan menu, banner, materi promosi, serta manipulasi foto.',
    tools: ['photoshop', 'illustrator', 'canva'],
  },
  {
    id: 'uiux', icon: 'layout-template', title: 'Desain UI/UX',
    text: 'Merancang alur pengguna (user flow), wireframe, dan tampilan antarmuka web maupun aplikasi, lalu menyusunnya menjadi prototipe yang bisa diklik.',
    tools: ['figma'],
  },
  {
    id: 'web', icon: 'code-xml', title: 'Pengembangan Web',
    text: 'Membuat dan mengelola website — landing page dan company profile dengan WordPress, front-end dengan HTML, CSS, dan JavaScript, serta back-end dasar dengan PHP, Laravel, dan MySQL.',
    tools: ['html', 'css', 'javascript', 'php', 'laravel', 'wordpress', 'mysql', 'vscode'],
  },
  {
    id: 'multimedia', icon: 'clapperboard', title: 'Multimedia',
    text: 'Editing video bergaya sinematik dan tipografi, thumbnail YouTube, serta undangan digital.',
    tools: ['premiere', 'capcut'],
  },
];

/* Semua software: name = label, file = assets/icons/tools/<file>.svg
   (null → memakai ikon bawaan). */
export const tools = {
  photoshop:  { name: 'Adobe Photoshop',    group: 'Desain', file: 'photoshop' },
  illustrator:{ name: 'Adobe Illustrator',  group: 'Desain', file: 'illustrator' },
  canva:      { name: 'Canva',              group: 'Desain', file: 'canva' },
  figma:      { name: 'Figma',              group: 'UI/UX',  file: 'figma' },
  html:       { name: 'HTML',               group: 'Kode',   file: 'html' },
  css:        { name: 'CSS',                group: 'Kode',   file: 'css' },
  javascript: { name: 'JavaScript',         group: 'Kode',   file: 'javascript' },
  php:        { name: 'PHP',                group: 'Kode',   file: 'php' },
  laravel:    { name: 'Laravel',            group: 'Kode',   file: 'laravel' },
  wordpress:  { name: 'WordPress',          group: 'Website', file: 'wordpress' },
  mysql:      { name: 'MySQL',              group: 'Database', file: 'mysql' },
  vscode:     { name: 'Visual Studio Code', group: 'Kode',   file: 'vscode' },
  premiere:   { name: 'Adobe Premiere Pro', group: 'Video',  file: 'premiere' },
  capcut:     { name: 'CapCut',             group: 'Video',  file: null, icon: 'scissors' },
};

/* ------------------------------------------------- PENGALAMAN & PENDIDIKAN
   Urut kronologis. Tanggal diambil dari CV. */
export const timeline = [
  {
    period: '2020 — 2023', type: 'Pendidikan', icon: 'graduation-cap',
    title: 'SMK Negeri 1 Cibinong',
    subtitle: 'Jurusan Multimedia',
    points: [
      'Konsentrasi di bidang Multimedia.',
      'Sertifikat kompetensi BNSP bidang Multimedia (KKNI Level II).',
      'Nilai rata-rata akhir: 83,71.',
    ],
  },
  {
    period: 'Jul 2022 — Okt 2022', type: 'Magang', icon: 'briefcase',
    title: 'PT ASEANBAY',
    subtitle: 'Magang · Desain Grafis & Pengembangan Web (Digital Marketing)',
    points: [
      'Mendesain flyer dan poster digital sesuai target pasar.',
      'Mengelola dan memantau website penjualan.',
      'Menulis artikel deskripsi produk untuk pemasaran.',
    ],
  },
  {
    period: 'Mei 2023 — Jun 2023', type: 'Pelatihan', icon: 'award',
    title: 'Pelatihan Desain Grafis — DISNAKER',
    subtitle: 'Program tiga bulan dari Dinas Tenaga Kerja (Balai Latihan Kerja)',
    points: [
      'Komposisi dan tipografi untuk layout yang lebih kuat.',
      'Latihan ilustrasi dan menggambar.',
      'Memahami brief desain sesuai kebutuhan klien.',
    ],
  },
  {
    period: 'Agu 2023 — Okt 2024', type: 'Freelance', icon: 'sparkles',
    title: 'Freelance Spesialis Multimedia',
    subtitle: 'Mandiri',
    points: [
      'Jasa desain grafis — poster, banner, flyer, dan lainnya.',
      'Pembuatan website landing page.',
      'Logo dan ilustrasi sesuai keinginan klien.',
      'Editing video bergaya sinematik & tipografi; undangan pernikahan digital.',
    ],
  },
];

export const certificates = [
  { date: 'Mei 2023', title: 'Sertifikat Kompetensi — Jasa Multimedia (KKNI Level II)', issuer: 'BNSP · LSP SMK Negeri 1 Cibinong' },
  { date: 'Agu 2023', title: 'Sertifikat Kompetensi — Desainer Grafis Muda', issuer: 'BNSP · LSP BBPLK Bekasi' },
  { date: 'Okt 2025', title: 'Seminar Wajib Entrepreneur — peserta', issuer: 'BSI Entrepreneur Center, Universitas BSI' },
  { date: 'Des 2025', title: 'Sekolah Pasar Modal — peserta', issuer: 'Phillip Sekuritas Indonesia' },
  { date: 'Jun 2026', title: 'Workshop UI/UX — From Idea to Interface', issuer: 'HIMSI Universitas BSI Kampus Kota Bogor' },
  { date: 'Jun 2026', title: 'Uji Profisiensi Sistem Basis Data — hasil: Expert (14 JP)', issuer: 'PT Iner Corp Indonesia' },
  { date: 'Agu 2026', title: 'Barak Jurnalistik 2026 — peserta', issuer: 'Radar Bogor' },
];

/* -------------------------------------------------------- DESAIN GRAFIS */
export const designCategories = [
  'Desain Logo',
  'Identitas Brand',
  'Media Sosial',
  'Poster',
  'Iklan',
  'Manipulasi Foto',
  'Materi Promosi',
  'Thumbnail YouTube',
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
    category: 'Poster',
    year: null,
    text: 'Seri poster ilustrasi bertema persatuan dalam keberagaman — para pelajar dari latar berbeda bergerak menuju satu masa depan. Terdiri dari poster utama, versi presentasi, dan kartu penjelasan ide.',
    images: [
      img('poster-beragam-1', 'Poster “Beragam Kita Berdaya” bergambar ilustrasi pelajar dengan tulisan “Berbeda warna, satu tujuan dan masa depan”', 0.707),
      img('poster-beragam-2', 'Versi presentasi poster “Beragam Kita Berdaya”', 0.707),
      img('poster-beragam-3', 'Kartu konsep yang menjelaskan ide utama poster', 0.707),
    ],
  },
  {
    id: 'canva-pro-tips',
    title: 'Rahasia Desain Canva Profesional',
    category: 'Media Sosial',
    year: null,
    text: 'Carousel Instagram edukasi 6 slide berisi tips agar desain Canva terlihat profesional — palet warna, ruang kosong, mockup, dan pemilihan font — dengan gaya kolase patung klasik.',
    images: [1, 2, 3, 4, 5, 6].map((n) => img(`feed-canva-${n}`, `Slide carousel Instagram ${n} dari 6 — tips desain Canva`, 0.8)),
  },
  {
    id: 'pc-review-thumbnails',
    title: 'Thumbnail Review Hardware PC',
    category: 'Thumbnail YouTube',
    year: null,
    text: 'Kumpulan thumbnail YouTube untuk video review dan rakit PC — casing, PSU, RAM, dan webcam. Tipografi tebal, potongan produk yang kontras, dan judul yang tetap terbaca di ukuran kecil.',
    images: [
      ['thumb-01', 'Review Casing M-ATX — Tecware VX Trinity M2'],
      ['thumb-02', 'Review casing Tecware Neo M3'],
      ['thumb-03', 'Casing Mesh Airflow — Tecware Fusion 3'],
      ['thumb-04', 'Apakah ini casing ODM?'],
      ['thumb-05', 'Tecware Neo M3 diisi ITX'],
      ['thumb-06', 'Tutorial upgrade VGA dari Ryzen seri G — sebelum & sesudah'],
      ['thumb-07', 'Review webcam 4K EMEET C60E'],
      ['thumb-08', 'Mari jajal PSU Aero Bronze 650W'],
      ['thumb-09', 'Aerocool Tern Mini'],
      ['thumb-10', 'RAM lagi mahal'],
      ['thumb-11', 'Tecware VX Trinity M2 Segotep F14'],
      ['thumb-12', 'Rakit 16,6 juta tanpa VGA'],
      ['thumb-13', 'Part yang cocok untuk PC mini ITX'],
    ].map(([b, t]) => img(b, `Thumbnail YouTube — ${t}`, 1.778)),
  },
  {
    id: 'detak-nasional-logo',
    title: 'Logo Detak Nasional',
    category: 'Desain Logo',
    year: '2023',
    text: 'Logo untuk portal berita Detak Nasional: huruf “D” biru muda yang juga dipakai sebagai ikon situs, versi logo penuh, dan versi dengan kotak warna untuk header.',
    images: [
      img('detak-logo-1', 'Logo utama Detak Nasional di latar putih', 1.6),
      img('detak-logo-2', 'Variasi logo Detak Nasional dan ikon huruf D', 1.6),
    ],
  },
  {
    id: 'krezz-brochure',
    title: 'Brosur & Menu Krezz Premium Stik',
    category: 'Materi Promosi',
    year: null,
    text: 'Brosur lipat tiga untuk brand camilan: tentang brand, visi & misi, kontak, dan daftar harga lengkap, memakai foto produk yang hangat di atas latar gelap.',
    images: [
      img('brosur-krezz-1', 'Brosur Krezz sisi luar — tentang, kontak, dan sampul', 1.414),
      img('brosur-krezz-2', 'Brosur Krezz sisi dalam — visi, misi, dan menu', 1.414),
    ],
  },
  {
    id: 'petarung-banner',
    title: 'Petarung Baja dari Timur',
    category: 'Iklan',
    year: null,
    text: 'Banner acara ukuran besar dengan judul bergaya metalik sinematik dan lapisan gambar bertema militer.',
    images: [img('banner-petarung', 'Banner lebar “Petarung Baja dari Timur”', 2.5)],
  },
  {
    id: 'safety-week-2023',
    title: 'Agenda Safety Week 2023',
    category: 'Poster',
    year: '2023',
    text: 'Poster agenda pekan keselamatan kerja di industri — ilustrasi petugas K3, gambar pabrik, dan jadwal kegiatan berwarna untuk setiap unit.',
    images: [img('safety-week', 'Poster “Agenda Safety Week 2023” berisi jadwal kegiatan setiap unit', 0.667)],
  },
  {
    id: 'mlbb-tournament',
    title: 'Turnamen MLBB Lonestar',
    category: 'Poster',
    year: '2025',
    text: 'Poster turnamen esports dengan gradasi neon, karakter game, dan informasi yang tersusun jelas: hadiah, biaya pendaftaran, tanggal, slot, dan metode pembayaran.',
    images: [img('mlbb-tournament', 'Poster turnamen Mobile Legends “Lonestar” dengan info hadiah dan pendaftaran', 1)],
  },
  {
    id: 'sumringah-dimsum',
    title: 'Promo Menu SumRingah Dimsum',
    category: 'Iklan',
    year: null,
    text: 'Iklan media sosial untuk brand dimsum: tipografi miring yang tegas, foto produk dari atas, panah gambar tangan ke tiap varian rasa, dan harga dalam balon kata.',
    images: [img('dimsum', 'Desain iklan “Spesial Menu Dimsum” dengan keterangan varian rasa dan harga', 0.8)],
  },
  {
    id: 'canva-premium',
    title: 'Iklan Produk Canva Premium',
    category: 'Iklan',
    year: '2024',
    text: 'Konten promosi untuk penjual produk digital, dengan mockup ponsel bertema, area QR untuk pemesanan, dan info kontak.',
    images: [img('canva-premium', 'Desain iklan Canva Premium dengan mockup ponsel dan kode QR pemesanan', 0.8)],
  },
  {
    id: 'jasa-desain-grafis',
    title: 'Promosi Jasa Desain Grafis',
    category: 'Materi Promosi',
    year: null,
    text: 'Konten promosi jasa desain grafis freelance: daftar layanan, harga mulai, dan mockup ponsel yang menampilkan portofolio Instagram.',
    images: [img('jasa-desain', 'Konten promosi “Jasa Desain Grafis” berisi daftar layanan desain', 0.8)],
  },
  {
    id: 'need-a-website',
    title: 'Promosi Jasa Website',
    category: 'Materi Promosi',
    year: null,
    text: 'Konten promosi jasa pembuatan website yang bersih, memadukan mockup perangkat dengan poin keunggulan singkat dan info kontak.',
    images: [img('need-website', 'Konten promosi “Need A Website?” dengan mockup laptop', 0.8)],
  },
  {
    id: 'aksi-nyata',
    title: 'Aksi Nyata Membangun Lingkungan',
    category: 'Media Sosial',
    year: '2025',
    text: 'Sampul media sosial vertikal untuk kegiatan gotong royong di lingkungan RT, dengan kolase sobekan kertas, penanda tanggal, dan info lokasi.',
    images: [img('aksi-nyata', 'Desain media sosial vertikal “Aksi Nyata Membangun Lingkungan”', 0.5625)],
  },
  {
    id: 'bring-us-the-creativity',
    title: 'Bring Us The Creativity',
    category: 'Manipulasi Foto',
    year: null,
    text: 'Manipulasi foto yang dibingkai dalam tampilan antarmuka Photoshop — potret ganda, elemen kolase, dan tulisan script, untuk konten kreatif pribadi.',
    images: [img('bring-creativity', 'Manipulasi foto “Bring Us The Creativity” di dalam bingkai antarmuka Photoshop', 0.8)],
  },
  {
    id: 'memorial-exhibition',
    title: 'Memorial Exhibition',
    category: 'Manipulasi Foto',
    year: null,
    text: 'Manipulasi foto yang menempatkan foto-foto pribadi di dalam bingkai galeri berukir di ruang museum, ditambah karya “pameran” berisi kode QR.',
    images: [
      img('memori-1', 'Manipulasi foto — foto berbingkai di ruang museum bernuansa merah', 0.666),
      img('memori-2', 'Karya Memorial Exhibition dengan bingkai emas dan kode QR', 0.666),
    ],
  },
];

/* ------------------------------------------------------------ DESAIN UI/UX */
export const uiuxProjects = [
  {
    id: 'classhub',
    hidden: true,   // disembunyikan dulu — proyek belum selesai. Hapus baris ini untuk menampilkan lagi.
    title: 'CLASSHUB',
    kicker: 'Pusat Informasi Kelas & Manajemen Proyek',
    status: 'concept',
    platform: 'Aplikasi web',
    summary: 'Konsep satu tempat bagi sebuah kelas untuk menyimpan informasi dan mengerjakan tugas proyek (Project Based Learning): pengumuman di papan kelas, pengelolaan kelompok dan tugas, serta progres proyek yang terlihat jelas.',
    goal: 'Menyatukan informasi kelas, kerja kelompok PBL, tugas, dan progres ke dalam satu tempat — tidak tersebar di banyak saluran.',
    problem: null,
    role: 'Desain UI/UX',
    tools: ['figma'],
    features: [
      { icon: 'layout-dashboard', name: 'Dashboard', text: 'Ringkasan kelas, tugas terdekat, dan status proyek.' },
      { icon: 'megaphone', name: 'Class Board', text: 'Papan informasi dan pengumuman kelas.' },
      { icon: 'folder-kanban', name: 'PBL Hub', text: 'Ruang kerja untuk tugas Project Based Learning.' },
      { icon: 'activity', name: 'My Activity', text: 'Daftar tugas dan aktivitas milik pengguna sendiri.' },
      { icon: 'users', name: 'Kelola kelompok', text: 'Membuat dan mengatur kelompok proyek.' },
      { icon: 'list-todo', name: 'Kelola tugas', text: 'Membagi dan memantau tugas di dalam kelompok.' },
      { icon: 'trending-up', name: 'Progres proyek', text: 'Kemajuan setiap proyek dalam sekali lihat.' },
    ],
    process: null,
    userFlow: null,
    wireframes: [],
    screens: [],     // tambahkan ekspor Figma: [{ src, alt, caption }]
    prototype: '',   // link prototipe Figma
  },
  {
    id: 'ngajiyuk',
    title: 'NgajiYuk',
    kicker: 'Aplikasi belajar Islam untuk pemula',
    status: 'prototype',
    statusNote: 'Prototipe web yang sudah berjalan (PHP & MySQL), dijalankan secara lokal.',
    platform: 'Aplikasi web (tampilan ponsel)',
    summary: 'Aplikasi yang membantu pemula belajar Islam secara bertahap. Materi dibagi ke 10 level — mulai dari Syahadat, Wudhu, dan Salat sampai Iman, Akhlak, Thaharah, Sirah, dan Adab — dan setiap materi diakhiri kuis berwaktu yang memberi XP. XP membuka level berikutnya, sehingga kemajuan belajar selalu terlihat.',
    goal: 'Memberi pemula jalur belajar yang sederhana, terstruktur, dan menyemangati, dengan kemajuan yang bisa dilihat.',
    problem: null,
    role: 'Desain UI/UX dan pengembangan aplikasi',
    tools: ['figma', 'html', 'css', 'javascript', 'php', 'mysql'],
    features: [
      { icon: 'sparkles', name: 'Onboarding', text: 'Splash screen, halaman sambutan, daftar, masuk, dan lupa kata sandi.' },
      { icon: 'house', name: 'Beranda', text: 'Lencana level, bar XP menuju level berikutnya, dan tur fitur singkat.' },
      { icon: 'book-open', name: 'Materi belajar', text: '30 materi dalam 10 level, masing-masing berisi bacaan singkat.' },
      { icon: 'circle-help', name: 'Latihan & kuis', text: 'Kuis pilihan ganda berwaktu untuk setiap materi, bernilai XP.' },
      { icon: 'trophy', name: 'Progres belajar', text: 'Halaman “Fokus Belajar” yang menunjukkan materi aktif dan XP yang dibutuhkan.' },
      { icon: 'clock', name: 'Fitur harian', text: 'Jadwal salat, doa harian dengan pencarian, surat pendek, dan catatan kajian.' },
      { icon: 'settings', name: 'Pengaturan', text: 'Profil, tema gelap/terang, dan pengingat.' },
    ],
    process: null,
    userFlow: ['Splash', 'Sambutan', 'Daftar / Masuk', 'Beranda', 'Pilih materi', 'Baca materi', 'Kerjakan kuis', 'Dapat XP', 'Level berikutnya terbuka'],
    wireframes: [],
    screens: [
      ['index', 'Splash screen'], ['welcome', 'Sambutan'], ['login', 'Masuk'], ['register', 'Daftar'],
      ['dashboard', 'Beranda dengan level & XP'], ['materi', 'Modul materi'], ['materi-isi', 'Isi materi'],
      ['latihan', 'Daftar latihan kuis'], ['kuis', 'Kuis berwaktu'], ['perjalanan', 'Fokus belajar per level'],
      ['jadwal-solat', 'Jadwal salat'], ['doa-harian', 'Doa harian'], ['surat-pendek', 'Surat pendek'],
      ['catatan', 'Catatan kajian'], ['setting', 'Pengaturan'],
    ].map(([f, c]) => ({ src: `assets/images/ui-ux/ngajiyuk-${f}.webp`, alt: `NgajiYuk — layar ${c}`, caption: c })),
    prototype: '',
  },
];

/* ---------------------------------------------------- WEBSITE & PROGRAM */
export const devProjects = [
  {
    id: 'iup-exchange',
    title: 'IUP-Exchange',
    kicker: 'Website company profile perusahaan tambang',
    status: 'tbc',        // ubah ke 'completed' bila sudah selesai (dan isi `link` jika masih online)
    summary: 'Website company profile untuk IUP-Exchange, perusahaan mediasi dan monetisasi aset tambang di Indonesia. Satu halaman panjang yang memperkenalkan perusahaan, komitmen transparansi, produk unggulan (IUP Brokerage, Commodities, Management Services), layanan, dan formulir kontak.',
    tech: ['WordPress', 'Elementor', 'Astra', 'WPForms', 'GTranslate'],
    features: [
      'Hero dengan tombol ajakan dan kartu info cepat (jam layanan, dukungan, area layanan, kontak)',
      'Produk unggulan beserta kisaran harganya',
      'Daftar layanan: investasi & pendanaan, legal & perjanjian, data & valuasi, operasional lapangan',
      'Formulir kontak (WPForms) dan bagian lokasi kantor',
      'Pilihan bahasa Inggris / Indonesia',
      'Tampilan responsif untuk desktop dan ponsel',
    ],
    role: null,
    result: null,
    link: '',
    repo: '',
    screens: [
      { src: 'assets/images/dev/iup-desktop.webp', alt: 'Website IUP-Exchange — tampilan desktop', device: 'desktop', caption: 'Beranda (desktop)' },
      { src: 'assets/images/dev/iup-products.webp', alt: 'Website IUP-Exchange — produk unggulan', device: 'desktop', caption: 'Produk unggulan' },
      { src: 'assets/images/dev/iup-services.webp', alt: 'Website IUP-Exchange — layanan dan formulir kontak', device: 'desktop', caption: 'Layanan & formulir kontak' },
      { src: 'assets/images/dev/iup-mobile.webp', alt: 'Website IUP-Exchange — tampilan ponsel', device: 'mobile', caption: 'Beranda (ponsel)' },
    ],
  },
  {
    id: 'ngajiyuk-web',
    title: 'NgajiYuk — Aplikasi Web',
    kicker: 'Aplikasi belajar dengan PHP & MySQL',
    status: 'prototype',
    summary: 'Versi kode dari desain NgajiYuk: aplikasi PHP bertampilan ponsel dengan akun pengguna, database MySQL berisi materi dan soal kuis, sistem level berbasis XP, dan fitur harian. Lihat juga studi kasusnya di Desain UI/UX.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'Daftar, masuk, keluar, dan lupa kata sandi (kata sandi di-hash)',
      'Materi dan soal kuis disimpan di MySQL (30 materi dalam 10 level)',
      'Kuis berwaktu yang memberi XP dan menaikkan level pengguna',
      'Catatan kajian per pengguna (tambah & hapus)',
      'Jadwal salat dari API publik',
      'Pilihan tema gelap / terang',
    ],
    role: null,
    result: null,
    link: '',
    repo: '',
    related: 'uiux/ngajiyuk',
    screens: [
      { src: 'assets/images/ui-ux/ngajiyuk-dashboard.webp', alt: 'NgajiYuk — beranda', device: 'mobile', caption: 'Beranda' },
      { src: 'assets/images/ui-ux/ngajiyuk-kuis.webp', alt: 'NgajiYuk — kuis', device: 'mobile', caption: 'Kuis' },
      { src: 'assets/images/ui-ux/ngajiyuk-jadwal-solat.webp', alt: 'NgajiYuk — jadwal salat', device: 'mobile', caption: 'Jadwal salat' },
      { src: 'assets/images/dev/ngajiyuk-erd.svg', alt: 'Diagram ERD database NgajiYuk: tabel users, catatan, materi, dan kuis', device: 'diagram', caption: 'Struktur database (ERD)' },
    ],
  },
  {
    id: 'bc-dkv-website',
    title: 'Business Center DKV',
    kicker: 'Website jasa desain & katalog merchandise',
    status: 'completed',
    summary: 'Website statis untuk Business Center DKV, yang melayani jasa desain dan merchandise. Berisi profil, penawaran jasa, daftar produk dengan halaman detail untuk tiap produk (kaos, hoodie, mug, tumbler, tote bag, gantungan kunci, photocard), tim, dan kontak. Dibangun dari template Bootstrap gratis (BootstrapMade) lalu disesuaikan.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'AOS'],
    features: [
      'Landing page dengan bagian tentang, penawaran, tim, dan kontak',
      'Daftar produk dengan tujuh halaman detail produk',
      'Animasi saat scroll (AOS) dan galeri gambar',
      'Tombol kontak WhatsApp',
      'Tampilan responsif',
    ],
    role: 'Desain dan pembuatan front-end (tercantum di footer situs)',
    result: null,
    link: '',
    repo: '',
    screens: [
      { src: 'assets/images/dev/bc-desktop.webp', alt: 'Website Business Center DKV — beranda', device: 'desktop', caption: 'Beranda' },
      { src: 'assets/images/dev/bc-products.webp', alt: 'Website Business Center DKV — daftar produk', device: 'desktop', caption: 'Daftar produk' },
      { src: 'assets/images/dev/bc-detail.webp', alt: 'Website Business Center DKV — detail produk hoodie', device: 'desktop', caption: 'Detail produk' },
    ],
  },
  {
    id: 'detak-nasional',
    title: 'Detak Nasional',
    kicker: 'Portal berita berbasis WordPress',
    status: 'tbc',
    summary: 'Proyek portal berita dengan WordPress dan Elementor. Pratinjau di sini menampilkan identitas visual situs — logo Detak Nasional, ikon huruf “D”, dan banner slot iklan header.',
    tech: ['WordPress', 'Elementor'],
    features: null,
    role: null,
    result: null,
    link: '',
    repo: '',
    visual: 'brand',      // tampilkan papan logo, bukan bingkai browser
    screens: [
      { src: 'assets/images/dev/detak-brand.webp', alt: 'Logo dan ikon Detak Nasional', device: 'brand', caption: 'Logo & ikon' },
      { src: 'assets/images/dev/detak-banner.webp', alt: 'Banner slot iklan header Detak Nasional ukuran 970×90', device: 'banner', caption: 'Banner slot iklan header' },
    ],
  },
  /* Template proyek baru — salin, isi, lalu hapus `hidden: true`:
  {
    id: 'proyek-baru', title: 'Nama Proyek', kicker: 'Jenis proyek', status: 'completed',
    summary: '…', tech: ['PHP'], features: ['…'], role: '…', result: '…', link: '', repo: '',
    screens: [{ src: 'assets/images/dev/....webp', alt: '…', device: 'desktop', caption: '…' }],
    hidden: true,
  },
  */
];
