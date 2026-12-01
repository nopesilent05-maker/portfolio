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
  live:         { label: 'Online',           tone: 'ok' },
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
   Urut dari yang terbaru. Tanggal diambil dari CV. */
export const timeline = [
  {
    period: 'Agu 2023 — Sekarang', type: 'Freelance', icon: 'sparkles',
    title: 'Freelance Spesialis Multimedia',
    subtitle: 'Mandiri',
    points: [
      'Jasa desain grafis — poster, banner, flyer, dan lainnya.',
      'Pembuatan website landing page.',
      'Logo dan ilustrasi sesuai keinginan klien.',
      'Editing video bergaya sinematik & tipografi; undangan pernikahan digital.',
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
    period: '2020 — 2023', type: 'Pendidikan', icon: 'graduation-cap',
    title: 'SMK Negeri 1 Cibinong',
    subtitle: 'Jurusan Multimedia',
    points: [
      'Konsentrasi di bidang Multimedia.',
      'Sertifikat kompetensi BNSP bidang Multimedia (KKNI Level II).',
      'Nilai rata-rata akhir: 83,71.',
    ],
  },
];

export const certificates = [
  { date: 'Agu 2026', title: 'Barak Jurnalistik 2026 — peserta', issuer: 'Radar Bogor' },
  { date: 'Jun 2026', title: 'Uji Profisiensi Sistem Basis Data — hasil: Expert (14 JP)', issuer: 'PT Iner Corp Indonesia' },
  { date: 'Jun 2026', title: 'Workshop UI/UX — From Idea to Interface', issuer: 'HIMSI Universitas BSI Kampus Kota Bogor' },
  { date: 'Des 2025', title: 'Sekolah Pasar Modal — peserta', issuer: 'Phillip Sekuritas Indonesia' },
  { date: 'Okt 2025', title: 'Seminar Wajib Entrepreneur — peserta', issuer: 'BSI Entrepreneur Center, Universitas BSI' },
  { date: 'Agu 2023', title: 'Sertifikat Kompetensi — Desainer Grafis Muda', issuer: 'BNSP · LSP BBPLK Bekasi' },
  { date: 'Mei 2023', title: 'Sertifikat Kompetensi — Jasa Multimedia (KKNI Level II)', issuer: 'BNSP · LSP SMK Negeri 1 Cibinong' },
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
];

/* ------------------------------------------------------------ PROYEK (UI/UX & WEBSITE)
   Setiap proyek punya halaman sendiri: proyek.html?id=<id>
   gallery = kelompok gambar yang tampil berurutan di halaman detail.
   device: 'desktop' | 'mobile' | 'wide' (diagram/banner, selebar halaman) */
const ui = (f, caption) => ({ src: `assets/images/ui-ux/ngajiyuk-${f}.webp`, caption, device: 'mobile' });
const dv = (f, caption, device = 'desktop') => ({ src: `assets/images/dev/${f}.webp`, caption, device });

export const uiuxProjects = [
  {
    id: 'classhub',
    hidden: true,   // disembunyikan dulu — proyek belum selesai. Hapus baris ini untuk menampilkan lagi.
    title: 'CLASSHUB',
    kicker: 'Pusat Informasi Kelas & Manajemen Proyek',
    status: 'concept',
    platform: 'Aplikasi web',
    summary: 'Konsep satu tempat bagi sebuah kelas untuk menyimpan informasi dan mengerjakan tugas proyek (Project Based Learning).',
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
    gallery: [],     // tambahkan ekspor Figma
    prototype: '',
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
    userFlow: ['Splash', 'Sambutan', 'Daftar / Masuk', 'Beranda', 'Pilih materi', 'Baca materi', 'Kerjakan kuis', 'Dapat XP', 'Level berikutnya terbuka'],
    gallery: [
      { title: 'Masuk & daftar', text: 'Pengguna baru disambut splash screen dan halaman sambutan, lalu bisa membuat akun atau masuk. Ilustrasi dan warna hijau dipakai agar terasa ramah untuk pemula.',
        items: [ui('index', 'Splash screen'), ui('welcome', 'Sambutan'), ui('login', 'Masuk'), ui('register', 'Daftar')] },
      { title: 'Belajar bertahap', text: 'Beranda menampilkan level dan XP pengguna. Materi disusun per level; setiap materi dibuka di halaman bacaan singkat, dan halaman “Fokus Belajar” menunjukkan apa yang harus diselesaikan untuk naik level.',
        items: [ui('dashboard', 'Beranda dengan level & XP'), ui('materi', 'Modul materi'), ui('materi-isi', 'Isi materi'), ui('perjalanan', 'Fokus belajar per level')] },
      { title: 'Latihan & kuis', text: 'Setiap materi punya kuis pilihan ganda dengan batas waktu. Jawaban benar memberi XP yang menaikkan level.',
        items: [ui('latihan', 'Daftar latihan kuis'), ui('kuis', 'Kuis berwaktu')] },
      { title: 'Fitur harian', text: 'Fitur pendukung ibadah sehari-hari: jadwal salat, doa harian yang bisa dicari, surat pendek, catatan kajian, dan pengaturan tema.',
        items: [ui('jadwal-solat', 'Jadwal salat'), ui('doa-harian', 'Doa harian'), ui('surat-pendek', 'Surat pendek'), ui('catatan', 'Catatan kajian'), ui('setting', 'Pengaturan')] },
    ],
    related: 'ngajiyuk-web',
    prototype: '',
  },
];

export const devProjects = [
  {
    id: 'iup-exchange',
    title: 'IUP-Exchange',
    kicker: 'Website company profile perusahaan tambang',
    status: 'tbc',        // ubah ke 'completed' bila sudah selesai (dan isi `link` jika masih online)
    platform: 'Website (desktop & ponsel)',
    summary: 'Website company profile untuk IUP-Exchange, perusahaan mediasi dan monetisasi aset tambang di Indonesia. Satu halaman panjang yang memperkenalkan perusahaan, komitmen transparansi, produk unggulan (IUP Brokerage, Commodities, Management Services), layanan, dan formulir kontak.',
    goal: 'Memberi calon klien gambaran yang jelas dan meyakinkan tentang perusahaan, produk, dan cara menghubunginya.',
    tech: ['WordPress', 'Elementor', 'Astra', 'Essential Addons', 'WPForms', 'GTranslate'],
    features: [
      { icon: 'monitor', name: 'Hero & info cepat', text: 'Tombol ajakan dan kartu info: jam layanan, dukungan, area layanan, kontak.' },
      { icon: 'layers', name: 'Produk unggulan', text: 'Tiga produk dengan kisaran harga yang mudah dibandingkan.' },
      { icon: 'briefcase', name: 'Daftar layanan', text: 'Investasi & pendanaan, legal, data & valuasi, operasional lapangan.' },
      { icon: 'mail', name: 'Formulir kontak', text: 'Formulir WPForms dan info kantor di bagian bawah.' },
      { icon: 'compass', name: 'Dua bahasa', text: 'Pilihan bahasa Inggris / Indonesia dengan GTranslate.' },
      { icon: 'smartphone', name: 'Responsif', text: 'Tata letak menyesuaikan desktop dan ponsel.' },
    ],
    role: null,
    link: '', repo: '',
    gallery: [
      { title: 'Halaman pembuka', text: 'Bagian pertama langsung menjelaskan apa yang ditawarkan perusahaan, dengan foto lokasi tambang sebagai latar dan empat kartu info cepat.',
        items: [dv('iup-desktop', 'Hero — desktop')] },
      { title: 'Komitmen & produk', text: 'Penjelasan komitmen transparansi perusahaan, lalu tiga produk unggulan dalam kartu yang berisi poin layanan dan kisaran harga.',
        items: [dv('iup-commitment', 'Komitmen transparansi'), dv('iup-products', 'Produk unggulan')] },
      { title: 'Layanan & kontak', text: 'Empat kelompok layanan disusun dalam grid, diikuti formulir kontak dan footer dengan info kontak perusahaan.',
        items: [dv('iup-services', 'Layanan'), dv('iup-contact', 'Formulir kontak'), dv('iup-footer', 'Footer')] },
      { title: 'Tampilan ponsel', text: 'Semua bagian ditumpuk menjadi satu kolom agar tetap nyaman dibaca di layar kecil.',
        items: [dv('iup-mobile', 'Hero — ponsel', 'mobile'), dv('iup-mobile-2', 'Produk — ponsel', 'mobile'), dv('iup-mobile-3', 'Layanan — ponsel', 'mobile')] },
    ],
  },
  {
    id: 'ngajiyuk-web',
    title: 'NgajiYuk — Aplikasi Web',
    kicker: 'Aplikasi belajar dengan PHP & MySQL',
    status: 'prototype',
    platform: 'Aplikasi web (tampilan ponsel)',
    summary: 'Versi kode dari desain NgajiYuk: aplikasi PHP bertampilan ponsel dengan akun pengguna, database MySQL berisi materi dan soal kuis, sistem level berbasis XP, dan fitur harian.',
    goal: 'Mengubah desain NgajiYuk menjadi aplikasi yang benar-benar bisa dipakai, lengkap dengan data materi dan kuis.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    features: [
      { icon: 'users', name: 'Akun pengguna', text: 'Daftar, masuk, keluar, dan lupa kata sandi; kata sandi disimpan dalam bentuk hash.' },
      { icon: 'database', name: 'Data di MySQL', text: '30 materi dalam 10 level dan soal kuisnya tersimpan di database.' },
      { icon: 'trophy', name: 'Sistem XP & level', text: 'Kuis berwaktu memberi XP dan menaikkan level pengguna secara otomatis.' },
      { icon: 'book-open', name: 'Catatan kajian', text: 'Catatan pribadi per pengguna (tambah & hapus).' },
      { icon: 'clock', name: 'Jadwal salat', text: 'Diambil dari API publik secara langsung.' },
      { icon: 'settings', name: 'Tema', text: 'Pilihan tema gelap / terang.' },
    ],
    role: null,
    link: '', repo: '',
    related: 'ngajiyuk',
    gallery: [
      { title: 'Struktur database', text: 'Empat tabel utama: users (akun, XP, level), materi (isi pelajaran per level), kuis (soal & kunci jawaban per materi), dan catatan (catatan milik tiap pengguna).',
        items: [{ src: 'assets/images/dev/ngajiyuk-erd.svg', caption: 'ERD database NgajiYuk', device: 'wide' }] },
      { title: 'Aplikasi yang berjalan', text: 'Tangkapan layar dari aplikasi yang dijalankan secara lokal.',
        items: [ui('dashboard', 'Beranda'), ui('kuis', 'Kuis'), ui('jadwal-solat', 'Jadwal salat'), ui('catatan', 'Catatan kajian')] },
    ],
  },
  {
    id: 'bc-dkv-website',
    title: 'Business Center DKV',
    kicker: 'Website jasa desain & katalog merchandise',
    status: 'completed',
    platform: 'Website statis',
    summary: 'Website untuk Business Center DKV, yang melayani jasa desain dan merchandise. Berisi profil, penawaran jasa, daftar produk dengan halaman detail untuk tiap produk (kaos, hoodie, mug, tumbler, tote bag, gantungan kunci, photocard), tim, dan kontak. Dibangun dari template Bootstrap gratis (BootstrapMade) lalu disesuaikan.',
    goal: 'Memperkenalkan Business Center DKV dan memudahkan calon pembeli melihat produk lalu menghubungi lewat WhatsApp.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'AOS'],
    features: [
      { icon: 'monitor', name: 'Landing page', text: 'Bagian tentang, penawaran, tim, dan kontak dalam satu halaman.' },
      { icon: 'layers', name: 'Katalog produk', text: 'Tujuh produk, masing-masing punya halaman detail.' },
      { icon: 'image', name: 'Galeri produk', text: 'Slider foto di halaman detail produk.' },
      { icon: 'sparkles', name: 'Animasi scroll', text: 'Elemen muncul halus saat di-scroll (AOS).' },
      { icon: 'message-circle', name: 'Tombol WhatsApp', text: 'Tombol kontak WhatsApp yang selalu terlihat.' },
    ],
    role: 'Desain dan pembuatan front-end (tercantum di footer situs)',
    link: '', repo: '',
    gallery: [
      { title: 'Halaman utama', text: 'Hero berwarna ungu dengan ilustrasi, lalu profil Business Center DKV dan empat layanan utama: desain grafis, percetakan, fotografi, dan web design.',
        items: [dv('bc-desktop', 'Hero'), dv('bc-about', 'Tentang kami'), dv('bc-offers', 'Penawaran jasa')] },
      { title: 'Katalog & detail produk', text: 'Daftar produk dalam grid foto. Setiap produk membuka halaman detail berisi slider foto, info bahan, harga, stok, dan deskripsi.',
        items: [dv('bc-products', 'Daftar produk'), dv('bc-detail', 'Detail hoodie'), dv('bc-tshirt', 'Detail kaos'), dv('bc-tumbler', 'Detail tumbler')] },
      { title: 'Kontak', text: 'Alamat, email, telepon, dan media sosial di bagian akhir halaman.',
        items: [dv('bc-contact', 'Kontak & footer')] },
    ],
  },
  {
    id: 'flower-digital-book',
    title: 'Flower Loading & Digital Book',
    kicker: 'Buku digital interaktif untuk rencana kencan',
    status: 'completed',
    platform: 'Website (ponsel & desktop) · online di Netlify',
    summary: 'Website interaktif berbentuk buku digital berisi rencana satu hari kencan sebagai kejutan ulang tahun. Dibuka dengan animasi bunga, lalu kotak kado, sebuah surat, dan kartu-kartu rencana yang muncul satu per satu — lengkap dengan jam, tempat, dan catatan kecil. Di akhir, semua rencana dirangkum dalam kartu “Peta Hari Kita” yang bisa disimpan sebagai gambar.',
    goal: 'Menyampaikan rencana kencan dengan cara yang hangat dan berkesan, seperti membuka buku cerita kecil.',
    tech: ['HTML', 'CSS', 'JavaScript', 'html2canvas', 'Netlify'],
    features: [
      { icon: 'sparkles', name: 'Animasi bunga', text: 'Layar pembuka dipenuhi bunga sebelum isi buku tampil.' },
      { icon: 'award', name: 'Kotak kado', text: 'Kado yang dibuka untuk memulai cerita.' },
      { icon: 'book-open', name: 'Surat & kartu bertahap', text: 'Surat pembuka, lalu kartu rencana yang muncul satu per satu dengan tombol “Hal kecil berikutnya”.' },
      { icon: 'map-pin', name: 'Jadwal & tempat', text: 'Setiap kartu berisi jam, nama tempat, dan catatan singkat.' },
      { icon: 'compass', name: 'Peta Hari Kita', text: 'Ringkasan seluruh rencana dalam satu linimasa bergambar.' },
      { icon: 'download', name: 'Simpan sebagai gambar', text: 'Kartu ringkasan bisa diunduh ke galeri ponsel (html2canvas).' },
    ],
    role: 'Konsep, desain, dan pembuatan',
    link: 'https://tourmaline-concha-2d0da4.netlify.app/',
    repo: '',
    gallery: [
      { title: 'Pembuka', text: 'Tombol “Masuk” di layar pertama membuka animasi bunga yang memenuhi layar, lalu kotak kado.',
        items: [dv('flower-1', 'Layar masuk', 'mobile'), dv('flower-loading', 'Animasi bunga — desktop')] },
      { title: 'Surat & kartu rencana', text: 'Isi buku dibaca pelan-pelan: surat pembuka, lalu satu kartu untuk setiap rencana, lengkap dengan jam dan tempat.',
        items: [dv('flower-2', 'Surat pembuka', 'mobile'), dv('flower-3', 'Rencana 11.00', 'mobile'), dv('flower-4', 'Rencana 12.30', 'mobile'), dv('flower-5', 'Rencana 16.00', 'mobile')] },
      { title: 'Peta Hari Kita', text: 'Semua rencana dirangkum dalam satu kartu linimasa bergambar yang bisa disimpan ke galeri.',
        items: [dv('flower-6', 'Peta Hari Kita — ponsel', 'mobile'), dv('flower-desktop', 'Peta Hari Kita — desktop')] },
    ],
  },
  {
    id: 'detak-bogor',
    title: 'Detak Bogor',
    kicker: 'Portal berita lokal Kabupaten Bogor',
    status: 'live',
    platform: 'Website berita (desktop & ponsel) · online',
    summary: 'Detak Bogor adalah portal berita online seputar Bogor — berita, bisnis, hukum, politik, wisata, olahraga, lifestyle, hiburan, dan Data Bogor — yang diterbitkan oleh PT Digital Media Metrosiber. Saya tercantum di halaman Redaksi sebagai IT & Desain, sekaligus sebagai salah satu reporter & editor.',
    goal: 'Menyajikan berita Bogor yang informatif, edukatif, dan menghibur, dengan tampilan yang mudah dibaca di ponsel maupun desktop.',
    tech: ['Modib CMS'],
    features: [
      { icon: 'layers', name: 'Kategori berita', text: 'Menu kategori: Berita, Bisnis, Hukum, Politik, Wisata, Olahraga, Lifestyle, Hiburan, dan Data Bogor.' },
      { icon: 'monitor', name: 'Headline & slider', text: 'Berita utama dalam slider besar dan baris headline berjalan di beranda.' },
      { icon: 'trending-up', name: 'Berita populer', text: 'Kolom samping berisi berita yang paling banyak dibaca.' },
      { icon: 'book-open', name: 'Halaman artikel', text: 'Foto utama dengan keterangan, jumlah pembaca, dan tombol bagikan ke media sosial.' },
      { icon: 'settings', name: 'Mode gelap & bahasa', text: 'Tombol mode gelap dan pilihan bahasa di bagian atas.' },
      { icon: 'smartphone', name: 'Responsif', text: 'Tata letak menyesuaikan layar ponsel dan desktop.' },
    ],
    role: 'IT & Desain (tercantum di halaman Redaksi)',
    link: 'https://detakbogor.com/',
    repo: '',
    gallery: [
      { title: 'Beranda', text: 'Bilah menu kategori berwarna biru-hijau khas Detak Bogor, slider berita utama, baris headline, dan kolom berita populer di samping.',
        items: [dv('detak-home', 'Beranda — desktop'), dv('detak-sections', 'Rubrik Data Bogor & Wisata')] },
      { title: 'Kategori & artikel', text: 'Halaman kategori menampilkan daftar berita dengan jumlah artikel; halaman artikel menampilkan foto utama, keterangan foto, dan tombol bagikan.',
        items: [dv('detak-category', 'Halaman kategori Berita'), dv('detak-article', 'Halaman artikel')] },
      { title: 'Tampilan ponsel', text: 'Menu kategori bisa digeser ke samping dan semua kartu berita disusun satu kolom.',
        items: [dv('detak-m-home', 'Beranda — ponsel', 'mobile'), dv('detak-m-sections', 'Rubrik Wisata — ponsel', 'mobile'), dv('detak-m-article', 'Artikel — ponsel', 'mobile')] },
      { title: 'Halaman Redaksi', text: 'Nama saya tercantum di halaman Redaksi Detak Bogor pada bagian IT & Desain.',
        items: [dv('detak-redaksi', 'Redaksi — desktop'), dv('detak-m-redaksi', 'Redaksi — ponsel', 'mobile')] },
    ],
  },
  /* Template proyek baru — salin, isi, lalu hapus `hidden: true`:
  {
    id: 'proyek-baru', title: 'Nama Proyek', kicker: 'Jenis proyek', status: 'completed',
    summary: '…', tech: ['PHP'], features: [{ icon: 'layers', name: '…', text: '…' }], role: '…', link: '', repo: '',
    gallery: [{ title: '…', text: '…', items: [{ src: 'assets/images/dev/....webp', caption: '…', device: 'desktop' }] }],
    hidden: true,
  },
  */
];

/* Semua gambar sebuah proyek dalam satu daftar (dipakai kartu & penampil gambar). */
export const shotsOf = (p) => (p.gallery || []).flatMap((g) => g.items);

/* Cari proyek berdasarkan id (UI/UX maupun website). */
export function findProject(id) {
  const u = uiuxProjects.find((p) => p.id === id && !p.hidden);
  if (u) return { area: 'uiux', project: u };
  const d = devProjects.find((p) => p.id === id && !p.hidden);
  return d ? { area: 'dev', project: d } : null;
}
