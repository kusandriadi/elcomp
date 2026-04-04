# Plan: Multi-Profile & Training History dengan Supabase

## Ringkasan

Tambah fitur login Google, profil anak (switch tanpa password), dan training history ke ElCompia. Menggunakan Supabase (PostgreSQL + Auth) langsung dari frontend. App tetap bisa dipakai tanpa login — semua fitur baru bersifat opsional.

---

## Keputusan Desain

### 1. Supabase, bukan PostgreSQL murni
- Tidak perlu hosting server sendiri — SDK langsung dari frontend
- Auth (Google OAuth) sudah built-in
- RLS mengamankan data walaupun anon key publik
- Free tier cukup untuk satu keluarga

### 2. Satu akun + switch profile (bukan login per anak)
- Parent login sekali pakai Google
- Buat profil anak (nama + emoji avatar)
- Anak tap profil mereka — tanpa password
- Parent bisa lihat history kedua anak

### 3. Login opsional
- Tanpa login: app jalan persis seperti sekarang, skor tidak disimpan
- Dengan login: skor otomatis tersimpan, ada dashboard history
- Tidak ada yang blocking — UX anak tidak terganggu

### 4. Simpan summary, bukan per-soal
- Hanya simpan: modul, level, operasi, skor, total soal, pakai timer, tanggal
- Tidak simpan detail tiap soal (overkill untuk dashboard sederhana)
- Cukup untuk lihat tren: "apakah anak membaik di perkalian?"

### 5. Offline: skip save, bukan queue
- Kalau offline, skor tetap tampil tapi tidak disimpan ke database
- Tidak perlu IndexedDB / sync queue (terlalu kompleks untuk benefit kecil)
- Tampilkan text kecil "Skor tidak disimpan (offline)" jika perlu

---

## Database Schema

### Tabel: `profiles`

| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | uuid PK | Auto-generate |
| `parent_user_id` | uuid FK → auth.users | Akun Google parent |
| `name` | text | Nama anak |
| `avatar` | text | Emoji avatar (🐻, 🐱, dll) |
| `created_at` | timestamptz | Default now() |

### Tabel: `training_sessions`

| Kolom | Tipe | Keterangan |
|-------|------|------------|
| `id` | uuid PK | Auto-generate |
| `profile_id` | uuid FK → profiles | Profil anak mana |
| `module` | text | `'math'` atau `'typing'` |
| `level` | text | `'tk'`, `'1'`, `'2'`, dll (null untuk typing) |
| `operation` | text | `'penjumlahan'`, dll (null untuk typing) |
| `score` | integer | Skor mentah (0-10) |
| `total_questions` | integer | Jumlah soal (default 10) |
| `use_timer` | boolean | Apakah pakai timer |
| `created_at` | timestamptz | Waktu selesai |

### RLS Policies

```sql
-- profiles: user hanya bisa akses profil anak sendiri
CREATE POLICY "own profiles" ON profiles
  FOR ALL USING (parent_user_id = auth.uid());

-- training_sessions: user hanya bisa akses session anak sendiri
CREATE POLICY "own children sessions" ON training_sessions
  FOR SELECT USING (profile_id IN (SELECT id FROM profiles WHERE parent_user_id = auth.uid()));

CREATE POLICY "insert own children sessions" ON training_sessions
  FOR INSERT WITH CHECK (profile_id IN (SELECT id FROM profiles WHERE parent_user_id = auth.uid()));
```

---

## Auth Flow

```
Buka app
  ├── Belum login → Home biasa (tanpa fitur profile/history)
  │   └── Klik "Login Google" (link kecil di bawah) → Google OAuth → redirect balik
  └── Sudah login
      ├── Belum pilih profil → ProfilePicker (tap avatar anak)
      └── Sudah pilih profil → Home + info profil aktif
          ├── Main game → skor auto-save
          ├── Klik "History" → dashboard
          └── Klik "Switch Profile" → ProfilePicker
```

### OAuth di GitHub Pages
- Supabase handle OAuth flow (redirect ke Google, lalu balik ke `/elcomp/`)
- Token disimpan di `localStorage` oleh Supabase SDK (auto-refresh)
- `404.html` trick sudah handle SPA routing untuk callback URL
- Register redirect URLs di Supabase dashboard:
  - `https://kusandriadi.github.io/elcomp/`
  - `http://localhost:5173/elcomp/` (dev)

---

## Arsitektur File

### File baru

```
backend/supabase/
├── client.js          # Singleton Supabase client (baca env vars)
├── auth.js            # Auth store (writable), Google sign-in, profile selection
├── profiles.js        # CRUD profil anak
├── history.js         # Save & fetch training sessions
└── avatars.js         # Daftar preset emoji avatar

training/auth/
├── LoginButton.svelte     # Tombol "Login with Google"
├── ProfilePicker.svelte   # Pilih profil anak (cards besar, tap-friendly)
├── ProfileManager.svelte  # Buat/edit/hapus profil (untuk parent)
└── UserMenu.svelte        # Menu kecil: profil aktif, switch, history, logout

training/history/
├── HistoryDashboard.svelte  # Overview per-anak (total sesi, rata-rata skor)
└── SessionList.svelte       # Daftar sesi per-anak (filter by modul/tanggal)
```

### File yang diubah

| File | Perubahan |
|------|-----------|
| `package.json` | Tambah `@supabase/supabase-js` |
| `.gitignore` | Tambah `.env.local`, `.env*.local` |
| `main.js` | Panggil `initAuth()` setelah mount |
| `App.svelte` | Tambah routes (profiles, history), import authStore, conditional UI |
| `training/math/ElMath.svelte` | Hook `saveTrainingSession()` di `handleSwitch` saat score |
| `training/read/ElRead.svelte` | Hook `saveTrainingSession()` di `handleSwitch` saat score |
| `training/TrainingScore.svelte` | Tampilkan indikator "tersimpan" / "tidak tersimpan" |
| `training/utils/navigation.js` | Tambah navigation helpers untuk routes baru |
| `.github/workflows/deploy.yml` | Pass `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dari secrets |

---

## Config & Environment

### `.env.local` (gitignored, untuk development)
```
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbG...
```

### GitHub Actions (`.github/workflows/deploy.yml`)
```yaml
- name: Build
  run: bun run build
  env:
    VITE_SUPABASE_URL: ${{ secrets.VITE_SUPABASE_URL }}
    VITE_SUPABASE_ANON_KEY: ${{ secrets.VITE_SUPABASE_ANON_KEY }}
```

### `backend/supabase/client.js`
```javascript
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = (url && key) ? createClient(url, key) : null;
```

Jika env vars tidak ada, `supabase` = null → semua fitur auth/history di-skip gracefully.

---

## Auth State Management

Svelte writable store (cocok dengan pola Svelte 4 yang dipakai di codebase):

```javascript
// backend/supabase/auth.js
import { writable } from 'svelte/store';

export const authStore = writable({
  user: null,
  session: null,
  activeProfile: null,
  profiles: [],
  loading: true,
});
```

- `initAuth()` → cek session dari localStorage, setup `onAuthStateChange` listener
- `signInWithGoogle()` → Supabase OAuth redirect
- `signOut()` → clear session + store
- `setActiveProfile(profile)` → update store + simpan ke localStorage
- Komponen subscribe pakai `$authStore`

---

## Hook Save History

Titik integrasi utama: `handleSwitch()` di ElMath.svelte dan ElRead.svelte.

```javascript
// Di handleSwitch, saat screen === 'score' / 'training-score'
import { get } from 'svelte/store';
import { authStore } from '../../backend/supabase/auth.js';
import { saveTrainingSession } from '../../backend/supabase/history.js';

if (event.detail.score !== undefined) {
    finalScore = event.detail.score;

    const auth = get(authStore);
    if (auth.activeProfile && navigator.onLine) {
        saveTrainingSession({
            profile_id: auth.activeProfile.id,
            module: 'math', // atau 'typing'
            level, operation, // dari state komponen
            score: event.detail.score,
            total_questions: totalQuestions,
            use_timer: useTimer,
        }).catch(err => console.warn('Save failed:', err));
    }
}
```

Save bersifat **fire-and-forget** — skor langsung ditampilkan tanpa tunggu network.

---

## Home Screen UI (setelah login)

```
┌────────────────────────────┐
│  🎮 Selamat Datang!        │
│  Platform Berpikir...       │
│                             │
│  Bermain sebagai: 🐻 Anak1  │  ← hanya muncul jika login + profil aktif
│                             │
│  [📚 Membaca & Menulis]    │
│  [🔢 Matematika]           │
│  [🧩 Logika]               │
│  [📊 Riwayat Latihan]      │  ← hanya muncul jika login
│                             │
│  Login with Google          │  ← hanya muncul jika belum login (text kecil)
│  Mari belajar sambil main!  │
└────────────────────────────┘
```

---

## Avatar Presets

Emoji avatars — tidak perlu upload gambar:

```javascript
export const AVATARS = [
  { id: 'bear', emoji: '🐻' },
  { id: 'cat', emoji: '🐱' },
  { id: 'dog', emoji: '🐶' },
  { id: 'rabbit', emoji: '🐰' },
  { id: 'panda', emoji: '🐼' },
  { id: 'lion', emoji: '🦁' },
  { id: 'unicorn', emoji: '🦄' },
  { id: 'star', emoji: '⭐' },
];
```

---

## History Dashboard

### Overview (per anak)
```
┌──────────────────────┐  ┌──────────────────────┐
│ 🐻 Anak 1            │  │ 🐱 Anak 2            │
│ Total: 45 sesi       │  │ Total: 32 sesi       │
│ Rata-rata: 78%       │  │ Rata-rata: 85%       │
│ Minggu ini: 12 sesi  │  │ Minggu ini: 8 sesi   │
│ [Lihat Detail]       │  │ [Lihat Detail]       │
└──────────────────────┘  └──────────────────────┘
```

### Detail (per anak)
- Daftar sesi terurut tanggal (terbaru di atas)
- Tiap baris: tanggal, modul, level/operasi, skor
- Filter by: modul (semua / math / typing)
- Warna skor: hijau (≥80%), kuning (50-79%), merah (<50%)

V1 tanpa chart — cukup angka + warna. Chart bisa ditambah nanti jika perlu.

---

## Urutan Implementasi

Setiap fase menghasilkan app yang deployable:

| # | Fase | Dampak ke user |
|---|------|----------------|
| 1 | Setup project Supabase + database (external) | Tidak ada |
| 2 | Install `@supabase/supabase-js`, buat `backend/supabase/` modules | Tidak ada |
| 3 | Environment config (.env.local, .gitignore, CI/CD) | Tidak ada |
| 4 | Auth UI: LoginButton, ProfilePicker, ProfileManager, UserMenu | Muncul tombol login (opsional) |
| 5 | Hook save history di ElMath + ElRead | Skor mulai tersimpan |
| 6 | History dashboard | Parent bisa lihat riwayat |
| 7 | Polish: indikator save di TrainingScore, offline handling | UX lebih baik |

---

## Potensi Masalah & Mitigasi

| Masalah | Mitigasi |
|---------|----------|
| OAuth redirect di GitHub Pages (base path `/elcomp/`) | 404.html trick handle SPA routing; test flow lengkap lebih awal |
| Flash "belum login" sebelum auth state selesai load | `authStore.loading = true` di awal; komponen tunggu loading selesai |
| Supabase client bundle size (~50-60 KB gzipped) | Acceptable; bisa dynamic import nanti jika perlu |
| Race condition multi-tab (ganti profil di tab lain) | V1 abaikan; bisa listen `storage` event nanti |
| Svelte 4 syntax vs Svelte 5 | Semua komponen baru tulis pakai Svelte 4 syntax (konsisten dengan codebase) |

---

## Prasyarat (sebelum mulai coding)

1. **Buat akun Supabase** di https://supabase.com (free tier)
2. **Buat project baru** di Supabase dashboard
3. **Enable Google Auth** di Authentication > Providers > Google
4. **Buat Google OAuth credentials** di Google Cloud Console
5. **Catat** `SUPABASE_URL` dan `SUPABASE_ANON_KEY` dari Project Settings > API
6. **Tambah GitHub Secrets**: `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`
