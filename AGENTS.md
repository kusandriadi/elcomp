# AGENTS.md

Panduan untuk AI agent yang bekerja di codebase ElCompia.

## Project Overview

ElCompia adalah PWA edukasi anak (membaca, matematika, logika) berbasis Svelte 5 + Vite 8 + TailwindCSS 4. Di-deploy ke GitHub Pages via GitHub Actions.

## Package Manager

**Gunakan `bun`, bukan `npm` atau `yarn`.** Lockfile: `bun.lock`.

```bash
bun install              # Install deps
bun run dev              # Dev server
bun run build            # Production build
```

## Arsitektur

### Pemisahan Backend / Frontend

- `backend/` — pure logic, tidak ada UI. Generator soal, data kata, utility functions.
- `training/` — Svelte components untuk UI, game flow, dan interaksi user.
- `components/` — shared UI components (HomeButton).

Jangan campur logic bisnis ke dalam Svelte components. Kalau perlu logika baru, taruh di `backend/`.

### Routing

SPA routing manual di `App.svelte` menggunakan `pushState` + `popstate` event. Tidak pakai library router.

- Navigasi antar halaman: gunakan `navigateTo()` di App.svelte atau `navigateToPage()` dari `training/utils/navigation.js`
- Sub-halaman reading (letter/word/typing) punya URL sendiri dan di-route lewat App.svelte, **bukan** lewat state lokal ElRead
- Tombol "Kembali" harus selalu navigate via `navigateToPage()`, bukan dispatch event ke parent

### Audio

Dua sistem audio:
1. **Tone.js** (CDN, `window.Tone`) — efek suara game (benar/salah/selesai). Harus panggil `ensureToneStarted()` sebelum pakai.
2. **Web Speech API** (`backend/utils/speechService.js`) — text-to-speech bahasa Indonesia. Jangan panggil `speechSynthesis.cancel()` sebelum `speak()` pertama kali (Chrome bug).

### Styling

TailwindCSS 4 dengan custom classes di `app.css`:
- `.btn-primary`, `.btn-secondary`, `.btn-success`, `.btn-link` — button styles
- `.card`, `.card-lg` — card containers
- `.input-field`, `.input-correct`, `.input-incorrect` — form inputs
- Semua button harus punya `min-height: 44px` untuk touch target mobile (sudah di-set global)

## Konvensi

### Menambah kata baru (Belajar Membaca)

Edit `backend/read/data/words.js`:
- `level1` — suku kata (2 huruf: ba, bi, bu)
- `level2` — kata sederhana (1-3 suku kata)
- `level3` — kata kompleks, frasa, kalimat pendek

Pastikan tidak ada duplikat dalam satu level.

### Menambah operasi matematika baru

1. Buat generator di `backend/math/generators/`
2. Daftarkan di `backend/math/data/operations.js`
3. Set level mana yang support di `backend/math/data/levels.js`

### Menambah modul baru (misal: Logika)

1. Buat folder `backend/logic/` untuk logic
2. Buat folder `training/logic/` untuk components
3. Tambah route di `App.svelte` (routes object + if block)
4. Tambah navigasi di home screen

### Game constants

Di `training/utils/constants.js`:
- `TOTAL_QUESTIONS: 10` — jumlah soal per sesi
- `TIMER_DURATION: 20` — detik per soal

## Testing

Belum ada test suite formal. Untuk verifikasi manual:
1. `bun run build` — pastikan build berhasil
2. Cek routing: home → sub-page → back → klik lagi (harus tetap responsif)
3. Cek audio: klik speaker icon harus bunyi di klik pertama
4. Cek mobile: tombol harus mudah di-tap (min 44px)

## CI/CD

GitHub Actions (`.github/workflows/deploy.yml`):
- Trigger: push ke `main`
- Steps: checkout → setup bun → install → build → deploy ke GitHub Pages
- Build output: `dist/` (termasuk `404.html` untuk SPA routing)

## Hal yang Perlu Diperhatikan

- Base path selalu `/elcomp/` (set di `vite.config.js`)
- `index.html` di-copy ke `404.html` saat build supaya SPA routing jalan di GitHub Pages
- PWA service worker auto-update — user otomatis dapat versi terbaru
- Tone.js di-load via CDN, bukan bundled — ada di `index.html` sebagai script tag
