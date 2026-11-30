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
│   └── icons/favicon.svg
├── css/
│   ├── style.css         # design system + semua komponen
│   ├── animations.css    # keyframes, state reveal, Reduce Motion
│   └── responsive.css    # laptop, tablet, ponsel
└── js/
    ├── projects.js       # ⭐ SEMUA KONTEN (profil, skill, pengalaman, proyek)
    ├── render.js         # membangun ruang & studi kasus dari projects.js
    ├── scene.js          # semesta 3D: inti, partikel, 5 portal, kamera
    ├── navigation.js     # router hash, transisi portal, menu, lightbox
    ├── animations.js     # reveal, magnetic button, kursor, tilt, warp
    ├── main.js           # urutan boot: loader → welcome → hub
    └── vendor/           # three.js (sudah di-tree-shake), gsap, ScrollTrigger, lenis
```

### Peta navigasi (hybrid)

| URL | Isi |
|---|---|
| `#/` | Main Universe (hub 3D) |
| `#/design` | Creative Design Gallery |
| `#/uiux` · `#/uiux/classhub` · `#/uiux/ngajiyuk` | UI/UX Design Lab + studi kasus |
| `#/dev` · `#/dev/<id>` | Development Space + detail proyek |
| `#/about` · `#/about/skills` · `#/about/experience` | About, Skills, Experience |
| `#/contact` | Contact |
| `#/work` | Indeks semua karya |

Semua bisa dicapai lewat portal 3D **dan** lewat menu/top bar. Link langsung (mis. `…/#/uiux/ngajiyuk`) melewati intro otomatis.

---

## Mengubah konten

Semua teks dan data ada di **`js/projects.js`**. Field yang `null` / kosong akan disembunyikan, atau tampil sebagai *slot placeholder* bergaris putus-putus yang jelas.

**Yang masih perlu Anda isi / konfirmasi:**

- [ ] `profile.photo` — foto profil (mis. `assets/images/about/profile.webp`, rasio 4:5).
- [ ] `profile.linkedin`, `profile.github`, `profile.behance` — otomatis tampil di Contact jika diisi.
- [ ] **CLASSHUB** — `problem`, `process`, `userFlow`, `wireframes`, `screens` (ekspor Figma), `prototype` (link Figma).
- [ ] **NgajiYuk** — `problem`, `process`, link `prototype` Figma; konfirmasi `role`.
- [ ] **IUP-Exchange** — ubah `status: 'tbc'` → `'completed'` bila sudah selesai, isi `role`, dan `link` jika masih online.
- [ ] **NgajiYuk Web Build**, **BC DKV** — konfirmasi `role`; tambahkan `repo` GitHub jika ada.
- [ ] **Detak Nasional** — screenshot & detail (butuh ekspor database untuk menjalankannya).
- [ ] **Programming / Database Projects** — screenshot, ERD, deskripsi.
- [ ] Kategori galeri **Logo Design** & **Brand Identity** masih kosong (tampil "soon").

Nilai `status` yang tersedia: `completed`, `prototype`, `concept`, `in-progress`, `tbc` (to be confirmed).

### Menambah karya desain

1. Ekspor gambar ke WebP dua ukuran: `nama-sm.webp` (lebar ±760 px) dan `nama-lg.webp` (lebar ±1800 px). Bisa pakai [Squoosh](https://squoosh.app) (gratis, di browser).
2. Simpan di `assets/images/design/`.
3. Tambahkan objek baru di `designWorks` (`js/projects.js`) — salin salah satu yang sudah ada. `ratio` = lebar ÷ tinggi.

---

## Aksesibilitas & performa

- **Skip Intro**, tombol **Reduce Motion** (tersimpan di browser, dan mengikuti setelan sistem `prefers-reduced-motion`).
- Navigasi keyboard: Tab ke label portal, panah ← → untuk berpindah portal, Enter untuk masuk, Esc untuk kembali.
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

Seluruh karya desain, screenshot, dan teks © Ikrom Muzadi.
