# AWA Fried Chicken — Official Web App

Aplikasi web modern **AWA Fried Chicken Indonesia (`@awa.chicken_official`)** yang dikonversi dari prototipe UI/UX menjadi arsitektur komponen modular menggunakan **JavaScript + React.js + Tailwind CSS + GSAP ScrollTrigger** (dengan bundler **Vite**).

## Tech Stack
- **React 18** (Functional Components & Hooks)
- **JavaScript (ES Modules / JSX)**
- **Tailwind CSS v3** (Custom theme warna `awa`, font `Oswald`, `Caveat`, `Plus Jakarta Sans`)
- **GSAP 3 + ScrollTrigger** (Hero 3-Layer Parallax, Pinned Section 4 Pilar, Horizontal Scroll Karya Rasa, Mask Reveal, Text Morph, Spring Pop, Highlighter Wipe, Letter Wave, Counting Stats, Blur-in, Tracking)
- **Vite 6**

## Struktur Direktori
- `index.html` — Entry HTML & Google Fonts
- `tailwind.config.js` — Konfigurasi tema kustom AWA Fried Chicken
- `src/index.css` — Direktif Tailwind & utilitas animasi CSS / mode *Reduced Motion*
- `src/data/awaData.js` — Data terpusat (menu, kemitraan, blog, galeri IG, dan kamus multibahasa ID/EN)
- `src/App.jsx` — Root aplikasi, state global (bahasa, *reduced motion*, modal), & integrasi `gsap.context()`
- `src/components/`
  - `AwaLogo.jsx` — Logo maskot ayam resmi AWA Indonesia (SVG)
  - `Navbar.jsx` — Header navigasi *sticky* & *mobile drawer*
  - `FloatingWidgets.jsx` — Pemilih bahasa mengambang (ID/EN) & *widget* WhatsApp interaktif
  - `HeroSection.jsx` — Slider Hero 3 layar + *Text Morph* + *Parallax*
  - `PromoBanners.jsx` — 3 poster promo utama
  - `PinnedFeatures.jsx` — *Pinned Section* keunggulan 4 pilar + fallback statis untuk *Reduced Motion*
  - `HorizontalSignature.jsx` — *Horizontal Scroll* 6 kartu "Karya Rasa AWA"
  - `MenuCatalog.jsx` — Katalog menu dengan filter kategori & tombol *Lihat Semua Menu*
  - `VideoBanner.jsx` — Banner video cerita AWA Official Reel
  - `BlogSection.jsx` — Carousel artikel & update Instagram dengan dukungan *touch swipe*
  - `GallerySection.jsx` — Galeri foto *masonry* `@awa.chicken_official`
  - `Footer.jsx` — CTA Kemitraan Modal 9 Jutaan & footer editorial
  - `Modals.jsx` — Modal Pesan Cepat WhatsApp, Video YouTube, Pembaca Artikel Blog, & Lightbox Galeri

## Cara Menjalankan Proyek

1. **Jalankan server pengembangan (Development):**
   ```bash
   npm run dev
   ```
2. **Buat *bundle* produksi:**
   ```bash
   npm run build
   ```
3. **Pratinjau hasil *build* produksi:**
   ```bash
   npm run preview
   ```
