# Ramzy Landing Page

Landing page resmi untuk **Ramzy**, RAM Manager & Focus Mode untuk Android, oleh Hilmi (MHFADev).

- Repo aplikasi: https://github.com/MHFADev/ramzy
- Download: https://github.com/MHFADev/ramzy/releases/latest
- Donasi: https://saweria.co/MHFADev

## Stack

- Vite 7 + React 19 + TypeScript (strict)
- CSS biasa dengan custom properties (tanpa Tailwind, tanpa library animasi)
- Plus Jakarta Sans lewat Google Fonts
- Deploy otomatis ke GitHub Pages lewat GitHub Actions

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + build ke dist/
npm run preview    # cek hasil build
```

Butuh Node.js 20 atau lebih baru.

## Struktur

```
index.html              meta SEO, Open Graph, favicon, script tema awal
public/
  assets/brand/         logo, favicon, apple-touch-icon, og-image
  assets/screens/       screenshot aplikasi
src/
  App.tsx               urutan section
  components/           satu file per section (Nav, Hero, Facts, Features, ...)
  hooks/                tema, preferensi gerak, IntersectionObserver, count-up
  i18n/                 kamus id.ts (sumber tipe) dan en.ts, provider bahasa
  data/                 link resmi, angka fakta, daftar file screenshot
  styles/               tokens, base, dan CSS per kelompok section
.github/workflows/      deploy ke GitHub Pages
```

## Mengganti aset

Semua aset ada di `public/assets/`. Tidak perlu mengubah kode.

| Aset | File | Catatan |
| --- | --- | --- |
| Logo / maskot | `public/assets/brand/ramzy-logo.png` (512 px) dan `ramzy-logo-192.png` | PNG persegi dengan sudut transparan |
| Favicon | `public/favicon.ico`, `assets/brand/favicon-32.png`, `favicon-64.png`, `apple-touch-icon.png` | Dibuat dari logo yang sama |
| Gambar share (Open Graph) | `public/assets/brand/og-image.png` | 1200 x 630 |
| Screenshot Dashboard | `public/assets/screens/dashboard.jpg` dan `dashboard.webp` | Dipakai di hero (webp) dan galeri (jpg) |
| Screenshot Task Manager | `public/assets/screens/task-manager.jpg` | Sudah terpasang |
| Screenshot Focus Mode | `public/assets/screens/focus-mode.jpg` | Sudah terpasang |
| Screenshot More Features | `public/assets/screens/more-features.jpg` | Sudah terpasang |

Untuk mengganti screenshot, timpa file dengan nama yang sama. Galeri juga mencoba ekstensi `.png` dan `.webp`, jadi `task-manager.png` juga terbaca. Gunakan rasio layar yang sama dengan screenshot Dashboard (720 x 1612) supaya tidak ada ruang kosong di bingkai.

Kalau mengganti `dashboard.jpg`, ganti juga `dashboard.webp` (hero memakai webp lebih dulu). Konversi cepat:

```bash
cwebp -q 86 dashboard.jpg -o dashboard.webp
```

## Mengubah teks

Semua teks ada di `src/i18n/id.ts` dan `src/i18n/en.ts`. `id.ts` menentukan bentuk kamus, jadi TypeScript akan menolak build kalau ada kunci di `en.ts` yang kurang atau berlebih. Link resmi ada di `src/data/links.ts`.

## Deploy ke GitHub Pages

1. Push proyek ini ke repo GitHub (branch `main`).
2. Buka **Settings > Pages**, pada **Source** pilih **GitHub Actions**.
3. Setiap push ke `main` menjalankan workflow `Deploy to GitHub Pages`. Situs aktif di `https://<username>.github.io/<nama-repo>/`.

Build memakai `base: './'`, jadi tidak perlu mengatur nama repo di konfigurasi.

Kalau nanti memakai domain sendiri:

- Tambahkan domain di **Settings > Pages > Custom domain**.
- Di `index.html`, ubah `og:image` menjadi URL absolut (misalnya `https://domainmu.com/assets/brand/og-image.png`) dan tambahkan `<link rel="canonical" href="https://domainmu.com/" />`. Sebagian platform share hanya membaca gambar Open Graph dengan URL absolut.

## Catatan

- Halaman dirender di sisi klien. Tanpa JavaScript, pengunjung hanya melihat ringkasan singkat dan link resmi (blok `noscript` di `index.html`).
- Tema dan bahasa tersimpan di `localStorage` (`ramzy-theme`, `ramzy-lang`).
- Semua angka di halaman adalah spesifikasi aplikasi dari informasi resmi. Tidak ada angka unduhan, rating, atau benchmark.
