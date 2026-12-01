# Ikrom Muzadi — Abstract Digital Universe

Website portofolio statis berbentuk **landing page satu halaman** (HTML, CSS, Vanilla JS). Bagian atas (hero) memakai semesta 3D interaktif (Three.js); animasi dengan GSAP dan smooth scroll dengan Lenis. Tidak butuh backend, database, atau build step.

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
├── index.html            # landing page (semua bagian)
├── proyek.html           # halaman detail proyek: proyek.html?id=<id>
├── demo/bc-dkv/          # salinan website Business Center DKV (bisa dikunjungi online)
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
│   ├── style.css         # design system + semua bagian halaman
│   ├── animations.css    # keyframes, efek muncul, mode Matikan animasi
│   ├── responsive.css    # laptop, tablet, ponsel
│   ├── project.css       # halaman detail proyek
│   └── extras.css        # hero, background parallax, galeri baris rata, tombol ke atas
└── js/
    ├── projects.js       # ⭐ SEMUA KONTEN (profil, skill, pengalaman, proyek)
    ├── render.js         # membangun semua bagian halaman & detail proyek
    ├── scene.js          # semesta 3D di hero: inti, partikel, 5 objek, kamera
    ├── navigation.js     # menu, penanda bagian aktif, galeri masonry
    ├── project-page.js   # isi halaman detail proyek
    ├── lightbox.js       # penampil gambar layar penuh
    ├── extras.js         # background parallax & tombol kembali ke atas
    ├── animations.js     # animasi teks hero, muncul saat scroll, smooth scroll
    ├── icons.js          # ikon UI (Lucide) sebagai SVG inline
    ├── main.js           # urutan boot: loader → halaman → semesta 3D
    └── vendor/           # three.js (sudah di-tree-shake), gsap, lenis
```

### Urutan halaman

Beranda (hero 3D) → Tentang → Keahlian → Karya Desain → UI/UX → Website → Pengalaman → Kontak.
Menu atas (di ponsel: tombol **Menu**) langsung menggulir ke tiap bagian. Objek 3D di hero juga bisa diklik untuk menuju bagiannya. Setiap proyek UI/UX dan website punya **halaman detail sendiri** (`proyek.html?id=...`) berisi ringkasan, tujuan, fitur, dan galeri tangkapan layar per bagian. Gambar besar dibuka dengan klik dan ditutup dengan tombol **Tutup** atau Esc.

Galeri desain memakai **baris rata (justified)**: gambar dibagi ke beberapa baris yang masing-masing diskalakan selebar galeri, jadi sisi kiri, kanan, dan bawah selalu rata.

---

## Mengubah konten

Semua teks dan data ada di **`js/projects.js`**. Field yang `null` / kosong akan disembunyikan, atau tampil sebagai *slot placeholder* bergaris putus-putus yang jelas.

**Yang masih perlu Anda isi / konfirmasi:**

- [ ] `profile.linkedin`, `profile.github`, `profile.behance` — otomatis tampil di Kontak jika diisi.
- [ ] **CLASSHUB** — sedang disembunyikan (`hidden: true`) karena belum selesai. Hapus baris itu, lalu isi `screens` (ekspor Figma) untuk menampilkannya lagi.
- [ ] **NgajiYuk** — link `prototype` Figma (opsional), `problem`, `process`.
- [ ] **IUP-Exchange** — `status` masih `'tbc'` (label status disembunyikan). Ubah ke `'completed'` bila sudah selesai; isi `role` dan `link`.
- [ ] Menambah gambar ke proyek: tambahkan item ke `gallery` proyek tersebut di `js/projects.js` (`device`: desktop / mobile / wide).
- [ ] Kategori **Identitas Brand** belum ada karyanya, jadi tidak ditampilkan. Kategori muncul otomatis begitu ada karya dengan kategori itu.

Bagian yang datanya kosong (`null` / `''` / `[]`) **otomatis disembunyikan** dari website, jadi pengunjung tidak melihat bagian yang "bolong".

Nilai `status` yang tersedia: `completed`, `live` (Online), `prototype`, `concept`, `in-progress`, `tbc` (to be confirmed).

### Menambah karya desain

1. Ekspor gambar ke WebP dua ukuran: `nama-sm.webp` (lebar ±760 px) dan `nama-lg.webp` (lebar ±1800 px). Bisa pakai [Squoosh](https://squoosh.app) (gratis, di browser).
2. Simpan di `assets/images/design/`.
3. Tambahkan objek baru di `designWorks` (`js/projects.js`) — salin salah satu yang sudah ada. `ratio` = lebar ÷ tinggi.

---

## Aksesibilitas & performa

- Tombol **Matikan animasi** di footer (tersimpan di browser, dan otomatis mengikuti setelan sistem `prefers-reduced-motion`).
- Bisa dipakai dengan keyboard: Tab untuk berpindah, Enter untuk membuka, Esc untuk menutup detail/gambar.
- Jika WebGL tidak tersedia, hero tampil tanpa 3D — semua konten tetap bisa diakses.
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
- [GSAP](https://gsap.com) — GSAP Standard License (gratis, termasuk penggunaan komersial)
- [Lenis](https://github.com/darkroomengineering/lenis) — MIT
- Space Grotesk & Inter — SIL Open Font License
- [Lucide](https://lucide.dev) (ikon UI) — ISC (`assets/icons/LUCIDE-LICENSE`)
- [Devicon](https://devicon.dev) (logo software) — MIT (`assets/icons/tools/DEVICON-LICENSE`). Logo software adalah merek dagang pemiliknya masing-masing dan dipakai hanya untuk menunjukkan software yang dikuasai.

Seluruh karya desain, screenshot, dan teks © Ikrom Muzadi.
