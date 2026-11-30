# Ikrom Muzadi — Abstract Digital Universe

Website portofolio statis (HTML, CSS, Vanilla JS) dengan lingkungan 3D interaktif (Three.js), animasi GSAP + ScrollTrigger, dan smooth scroll Lenis. Tidak butuh backend, database, atau build step.

> **Creative Designer & Developer** — *Turning Ideas Into Creative Digital Experiences.*

---

## Menjalankan secara lokal

Website memakai ES modules, jadi **harus dibuka lewat server lokal** (bukan klik dua kali `index.html`). Pilih salah satu:

```powershell
npx http-server . -p 5173 -c-1
```

```powershell
python -m http.server 5173
```

Atau di VS Code: ekstensi **Live Server** → *Open with Live Server*. Lalu buka `http://localhost:5173`.

---

## Struktur proyek

```
portfolio/
├── index.html            # kerangka halaman: loader, welcome, top bar, HUD, menu, dialog
├── _headers              # header cache & keamanan untuk Cloudflare Pages
├── assets/
│   ├── images/
│   │   ├── design/       # karya desain grafis (*-sm.webp kartu, *-lg.webp lightbox)
│   │   ├── ui-ux/        # layar NgajiYuk (diambil dari build yang berjalan)
│   │   ├── dev/          # screenshot website (IUP-Exchange, BC DKV)
│   │   ├── about/        # taruh foto profil di sini
│   │   └── og-cover.jpg  # gambar pratinjau saat link dibagikan
│   ├── docs/CV-Ikrom-Muzadi.pdf
│   ├── fonts/            # Space Grotesk & Inter (woff2, OFL)
│   └── icons/            # favicon + tools/ (logo software, Devicon)
├── css/
│   ├── style.css         # design system + komponen dasar
│   ├── animations.css    # keyframes, state reveal, Kurangi animasi
│   ├── responsive.css    # laptop, tablet, ponsel
│   └── components.css    # beranda (dock), ikon, tombol Beranda, kartu software
└── js/
    ├── projects.js       # ⭐ SEMUA KONTEN (profil, skill, pengalaman, proyek)
    ├── render.js         # membangun ruang & studi kasus dari projects.js
    ├── scene.js          # semesta 3D: inti, partikel, 5 portal, kamera
    ├── navigation.js     # router hash, transisi portal, menu, lightbox
    ├── animations.js     # reveal, magnetic button, kursor, tilt, warp
    ├── icons.js          # ikon UI (Lucide) sebagai SVG inline
    ├── main.js           # urutan boot: loader → welcome → hub
    └── vendor/           # three.js (sudah di-tree-shake), gsap, ScrollTrigger, lenis
```

### Peta navigasi (hybrid)

| URL | Isi |
|---|---|
| `#/` | Beranda (semesta 3D + menu kartu) |
| `#/design` | Galeri Desain Grafis |
| `#/uiux` · `#/uiux/classhub` · `#/uiux/ngajiyuk` | Desain UI/UX + detail proyek |
| `#/dev` · `#/dev/<id>` | Website & Program + detail proyek |
| `#/about` · `#/about/skills` · `#/about/experience` | Tentang Saya, Keahlian, Pengalaman |
| `#/contact` | Kontak |
| `#/work` | Semua Karya |

Semua bisa dicapai lewat objek 3D, lewat 5 kartu menu di Beranda, **dan** lewat menu/bar atas. Di setiap halaman ada tombol **← Beranda**. Link langsung (mis. `…/#/uiux/ngajiyuk`) melewati intro otomatis.

---

## Mengubah konten

Semua teks dan data ada di **`js/projects.js`**. Field yang `null` / kosong akan disembunyikan, atau tampil sebagai *slot placeholder* bergaris putus-putus yang jelas.

**Yang masih perlu Anda isi / konfirmasi:**

- [ ] `profile.photo` — foto profil (mis. `assets/images/about/profile.webp`, rasio 4:5). Selama kosong, tampil monogram "IM".
- [ ] `profile.linkedin`, `profile.github`, `profile.behance` — otomatis tampil di Kontak jika diisi.
- [ ] **CLASSHUB** — ekspor layar Figma ke `screens`, link `prototype`. Selama kosong, tampil papan ikon fitur ("Ilustrasi konsep fitur").
- [ ] **NgajiYuk** — link `prototype` Figma (opsional), `problem`, `process`.
- [ ] **IUP-Exchange** & **Detak Nasional** — `status` masih `'tbc'` (label status disembunyikan). Ubah ke `'completed'` bila sudah selesai; isi `role` dan `link`.
- [ ] **Detak Nasional** — screenshot situs belum bisa dibuat karena zip-nya tidak berisi database (`.sql`). Saat ini yang tampil adalah logo & banner aslinya.
- [ ] Kategori **Identitas Brand** belum ada karyanya, jadi tidak ditampilkan. Kategori muncul otomatis begitu ada karya dengan kategori itu.

Bagian yang datanya kosong (`null` / `''` / `[]`) **otomatis disembunyikan** dari website, jadi pengunjung tidak melihat bagian yang "bolong".

Nilai `status` yang tersedia: `completed`, `prototype`, `concept`, `in-progress`, `tbc` (to be confirmed).

### Menambah karya desain

1. Ekspor gambar ke WebP dua ukuran: `nama-sm.webp` (lebar ±760 px) dan `nama-lg.webp` (lebar ±1800 px). Bisa pakai [Squoosh](https://squoosh.app) (gratis, di browser).
2. Simpan di `assets/images/design/`.
3. Tambahkan objek baru di `designWorks` (`js/projects.js`) — salin salah satu yang sudah ada. `ratio` = lebar ÷ tinggi.

---

## Aksesibilitas & performa

- **Lewati Intro**, tombol **Kurangi animasi** (tersimpan di browser, dan mengikuti setelan sistem `prefers-reduced-motion`).
- Navigasi keyboard: Tab ke kartu menu, panah ← → untuk berpindah, Enter untuk masuk, Esc untuk kembali ke Beranda.
- Jika WebGL tidak tersedia, portal berubah menjadi grid kartu biasa — semua konten tetap bisa diakses.
- Kualitas 3D otomatis turun di perangkat lemah (jumlah partikel, pixel ratio), dan render berhenti saat tab tidak aktif atau saat konten menutupi kanvas.
- Gambar WebP + `loading="lazy"`; Three.js hanya memuat modul yang dipakai (±148 KB gzip).

---

## Deploy ke GitHub + Cloudflare Pages (gratis)

1. Buat repository baru di GitHub (mis. `portfolio`), lalu dari folder ini:

   ```powershell
   git init
   ```
   ```powershell
   git add .
   ```
   ```powershell
   git commit -m "Initial portfolio"
   ```
   ```powershell
   git branch -M main
   ```
   ```powershell
   git remote add origin https://github.com/<username>/portfolio.git
   ```
   ```powershell
   git push -u origin main
   ```

2. Buka **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, pilih repository tadi.
3. Pengaturan build:
   - Framework preset: **None**
   - Build command: *(kosongkan)*
   - Build output directory: **`/`**
4. Klik **Save and Deploy**. Website akan tersedia di `https://<nama-proyek>.pages.dev`. Setiap `git push` berikutnya akan otomatis ter-deploy ulang.

Penggunaan layanan gratis mengikuti ketentuan masing-masing platform (GitHub, Cloudflare).

---

## Lisensi pihak ketiga

- [Three.js](https://threejs.org) — MIT (`js/vendor/three.LICENSE`)
- [GSAP & ScrollTrigger](https://gsap.com) — GSAP Standard License (gratis, termasuk penggunaan komersial)
- [Lenis](https://github.com/darkroomengineering/lenis) — MIT
- Space Grotesk & Inter — SIL Open Font License
- [Lucide](https://lucide.dev) (ikon UI) — ISC (`assets/icons/LUCIDE-LICENSE`)
- [Devicon](https://devicon.dev) (logo software) — MIT (`assets/icons/tools/DEVICON-LICENSE`). Logo software adalah merek dagang pemiliknya masing-masing dan dipakai hanya untuk menunjukkan software yang dikuasai.

Seluruh karya desain, screenshot, dan teks © Ikrom Muzadi.
