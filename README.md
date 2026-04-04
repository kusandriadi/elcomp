# ElCompia

Platform belajar membaca, matematika, dan berpikir komputasi untuk anak. Dibangun sebagai PWA yang bisa di-install di Android dan iOS.

**Live:** https://kusandriadi.github.io/elcomp/

## Fitur

### Membaca & Menulis
- **Mengenal Huruf** — tampilkan huruf A-Z dengan audio pengucapan (Text-to-Speech Indonesia)
- **Belajar Membaca** — 3 level: suku kata, kata sederhana (355 kata), kata & frasa (300 kata)
- **Game Mengetik** — latihan mengetik kata dengan timer dan skor

### Matematika
- 5 tingkat: TK, Kelas 1-4
- 8 operasi: penjumlahan, pengurangan, perkalian, pembagian, desimal, pecahan, persentase, campuran
- Timer 20 detik per soal, 10 soal per sesi

### Lainnya
- Logika (segera hadir)
- PWA — bisa di-install dan dipakai offline
- Responsive — mendukung smartphone (320px) hingga desktop
- Audio feedback menggunakan Tone.js

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Framework | Svelte 5 |
| Build | Vite 8 |
| Styling | TailwindCSS 4 |
| Audio | Tone.js 14 (CDN) + Web Speech API |
| PWA | vite-plugin-pwa + Workbox |
| Package Manager | Bun |
| CI/CD | GitHub Actions → GitHub Pages |

## Development

```bash
# Install dependencies
bun install

# Start dev server (http://localhost:5173)
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

## Struktur Project

```
elcomp/
├── backend/                  # Business logic (tanpa UI)
│   ├── math/                 # Generator soal, level, operasi
│   │   ├── data/             # Konfigurasi level dan operasi
│   │   ├── generators/       # Generator per jenis operasi
│   │   └── services/         # Question generation, answer checking
│   ├── read/                 # Data huruf dan kata
│   │   ├── data/             # words.js (655+ kata), letters.js
│   │   └── services/         # Game initialization, shuffling
│   └── utils/                # Array, math, random, speech, game utils
├── training/                 # Frontend components (Svelte)
│   ├── components/           # Reusable: AudioButton, NavButtons, BackButton, dll
│   ├── utils/                # Constants, navigation, audio effects
│   ├── math/                 # ElMath.svelte + MathGame.svelte
│   └── read/                 # ElRead.svelte + LearnLetters, LearnReading, TypingGame
├── components/               # HomeButton.svelte
├── public/                   # PWA icons
├── App.svelte                # Root routing (SPA, pushState)
├── main.js                   # Entry point
├── app.css                   # Global styles + Tailwind
├── index.html                # HTML template
└── vite.config.js            # Vite + Svelte + Tailwind + PWA config
```

## Routing

| Path | Halaman |
|------|---------|
| `/elcomp/` | Home |
| `/elcomp/read` | Menu Membaca & Menulis |
| `/elcomp/read/letter` | Mengenal Huruf |
| `/elcomp/read/word` | Belajar Membaca |
| `/elcomp/read/typing` | Game Mengetik |
| `/elcomp/math` | Latihan Matematika |
| `/elcomp/logic` | Logika (coming soon) |

## Deploy

Push ke branch `main` otomatis trigger GitHub Actions yang build dan deploy ke GitHub Pages.

## Install sebagai App

- **Android**: Buka di Chrome → menu → "Install app"
- **iPhone**: Buka di Safari → Share → "Add to Home Screen"
