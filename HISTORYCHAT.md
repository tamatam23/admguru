# 📋 History Chat - Proyek AdmGuru
> Dokumen ini dibuat agar agen AI yang membacanya langsung paham konteks penuh proyek ini tanpa perlu tanya ulang dari awal.

---

## 👤 Profil Pemilik Proyek
- **Nama akun GitHub**: `tamatam23`
- **Email terdaftar**: `tamam.alhusyairy1@gmail.com`
- **OS**: Windows
- **Package manager**: pnpm (v12.21.0)
- **Working directory**: `D:\WEB APLIKASI SAYA\admguru`

---

## 🎯 Tujuan Proyek
Membangun aplikasi **AdmGuru** — Sistem Administrasi Guru berbasis web. Tahap saat ini baru selesai **fondasi/dasar teknis** (koneksi GitHub + Vercel + Neon DB). Belum ada fitur aplikasi sama sekali yang dibuat. Pemilik proyek sedang mencari referensi desain UI dan akan meminta pembuatan `DESIGN.md` serta slicing antarmuka setelah referensi ditemukan.

---

## ✅ Yang Sudah Selesai Dikerjakan

### 1. Struktur Proyek (Scaffolding)
- **Framework**: Next.js 16.4.6 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS 4
- **Command**: dibuat dengan `pnpm dlx create-next-app@latest`
- **Lokasi**: `D:\WEB APLIKASI SAYA\admguru`
- **Status build**: ✅ Build produksi (`pnpm build`) lulus tanpa error

### 2. Neon Database (PostgreSQL)
- **Status**: ✅ AKTIF & TERHUBUNG
- **Dashboard Neon**: https://console.neon.tech
- **Project Neon**: `admguru-db` (Region: AWS Asia Pacific / Singapore)
- **Database name**: `neondb`
- **Connection string (Pooled)** sudah disimpan di file `.env`:
  ```
  DATABASE_URL="postgresql://neondb_owner:npg_MsuYOT9DgEr0@ep-divine-credit-bi5nghw3-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
  DATABASE_URL_UNPOOLED="postgresql://neondb_owner:npg_MsuYOT9DgEr0@ep-divine-credit-bi5nghw3.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
  ```
- **ORM**: Prisma 6.19.3
- **Skema database** (`prisma/schema.prisma`): sudah dibuat dengan 3 model:
  - `User` → tabel `users` (id, email, name, role, timestamps)
  - `Profile` → tabel `profiles` (NIP, mapel, sekolah, HP)
  - `Class` → tabel `classes` (nama kelas, tingkat, tahun ajaran, guru pengampu)
- **Status tabel**: ✅ `pnpm db:push` sudah dijalankan — tabel sudah terbuat di Neon
- **Verifikasi koneksi**: ✅ Query `SELECT 1` ke Neon berhasil dijalankan langsung

### 3. GitHub Repository
- **URL**: https://github.com/tamatam23/admguru
- **Branch utama**: `main`
- **Status**: ✅ Sudah ter-push (kode terbaru ada di GitHub)
- **Auto-deploy**: Setiap push ke `main` → Vercel otomatis deploy ulang

### 4. Vercel Deployment
- **Status**: ✅ LIVE & RUNNING (Status: Ready)
- **URL produksi**: https://admguru-psi.vercel.app
- **Build ID**: `admguru-9xp935519-tamas-projects-84ea0052.vercel.app`
- **Environment Variables yang sudah diset di Vercel**:
  - `DATABASE_URL` → (connection string Neon di atas)
- **Framework detected**: Next.js (auto-detect, zero config)
- **Build command**: `pnpm build` (otomatis `prisma generate` via `postinstall`)

### 5. Halaman & Komponen yang Sudah Ada
- `src/app/page.tsx` → Halaman utama (dashboard status fondasi proyek, bukan fitur aplikasi asli)
- `src/app/layout.tsx` → Layout tanpa Google Fonts (agar build tidak gagal)
- `src/app/api/db-check/route.ts` → API endpoint untuk tes koneksi database (`GET /api/db-check`)
- `src/components/DbStatusWidget.tsx` → Widget interaktif di halaman utama untuk tes koneksi DB
- `src/lib/db.ts` → Singleton Prisma Client (pola standar Next.js + Prisma)

### 6. Konfigurasi & File Penting
| File | Keterangan |
| :--- | :--- |
| `.env` | Variabel environment lokal (DATABASE_URL & DATABASE_URL_UNPOOLED) |
| `.env.example` | Template `.env` untuk referensi (aman di-push ke GitHub) |
| `vercel.json` | Konfigurasi Vercel minimal `{"framework": "nextjs"}` |
| `prisma/schema.prisma` | Skema DB lengkap (3 model) dengan `directUrl` untuk migrasi |
| `pnpm-workspace.yaml` | Allow build untuk `prisma`, `@prisma/client`, `@prisma/engines`, `esbuild` |
| `package.json` | Scripts: `db:push`, `db:migrate`, `db:studio`, `db:generate`, `postinstall` |
| `next.config.ts` | Config Next.js: `cacheComponents`, `partialPrefetching`, Turbopack (CSS) |
| `README.md` | Panduan lengkap menghubungkan GitHub, Neon, dan Vercel |

### 7. Frontend Skills yang Sudah Diinstal
Dua set skill frontend standar kelas dunia sudah terpasang di proyek:

**A. Impeccable (v4.11.1)** — Tool desain frontend anti-slop
- Lokasi: `.gemini/skills/impeccable/` dan `.agent/skills/impeccable/`
- Hooks terpasang di: `.agents/hooks.json` dan `.gemini/settings.json`
- Commands tersedia: `shape`, `init`, `polish`, `audit`, `animate`, `bolder`, `critique`, dll.
- **Belum di-inisialisasi** (`/impeccable init` belum dijalankan — menunggu referensi desain dari pemilik)

**B. Emil Kowalski Skills (20 skill)** — Design Engineering & Motion
- Lokasi: `.agents/skills/`, `.claude/skills/`, `agent/skills/`
- Skill yang terinstal: `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`, `apple-design`, `ask-emil`, `ask-sonner`, `break-ui`, `choreograph`, `emil-design-eng`, `find-animation-opportunities`, `gestures`, `improve-animations`, `learn-taste`, `mobile-native`, `pick-ui-library`, `prototype`, `remove-animations`, `review-animations`, `write-swift`
- Tercatat di: `skills-lock.json`

### 8. Git Commit History
```
9e76156 feat: add Emil Kowalski design engineering and animation skills
e36ce5e feat: add Impeccable frontend design skills and quality hooks
dfac142 feat: add directUrl support for Neon pooled and unpooled connections
1572bce feat: initialize AdmGuru foundation with Next.js 16, Prisma ORM, Neon DB, and Vercel config
```

---

## ⏳ Yang Belum Dikerjakan (Menunggu Instruksi)
1. **`/impeccable init`** → Belum dijalankan. Menunggu pemilik proyek kembali membawa referensi desain UI.
2. **`DESIGN.md`** → Belum dibuat. Pemilik proyek sedang mencari referensi visual/desain.
3. **`PRODUCT.md`** → Belum dibuat.
4. **Slicing UI / Komponen Aplikasi** → Belum dimulai. Semua halaman yang ada sekarang hanyalah halaman status fondasi, bukan fitur aplikasi yang sebenarnya.
5. **Autentikasi / Login** → Belum ada (NextAuth, Clerk, atau lainnya belum dipilih).
6. **Fitur aplikasi apapun** → Belum ada (dashboard guru, manajemen kelas, jurnal mengajar, dll — semuanya belum dibuat).

---

## 📌 Pekerjaan Berikutnya (Ketika Pemilik Kembali)
Pemilik proyek akan membawa **referensi desain UI** (screenshot, link Dribbble, Figma, dll), lalu meminta:
1. Buat **`DESIGN.md`** (design tokens, palet warna, tipografi, komponen utama, dll)
2. Lanjutkan **slicing antarmuka / komponen UI** sesuai desain referensi
3. Gunakan skill **Impeccable** dan **Emil Kowalski** untuk memastikan kualitas design engineering kelas dunia

---

## 🛠️ Perintah Penting untuk Referensi Agen Berikutnya
```bash
# Menjalankan dev server lokal
pnpm dev

# Build produksi
pnpm build

# Sinkronisasi skema Prisma ke Neon DB
pnpm db:push

# Lihat tabel database via GUI browser
pnpm db:studio

# Push ke GitHub (otomatis trigger Vercel redeploy)
git add .
git commit -m "..."
git push origin main
```

---

## ⚠️ Hal Penting yang Harus Diperhatikan
1. **File `.env` JANGAN pernah di-push ke GitHub** (sudah ada di `.gitignore`). File ini berisi password database Neon yang nyata.
2. **Jangan gunakan Turbopack untuk build produksi** di mesin lokal ini — ada bug permission pada symlink pnpm di Windows. Gunakan `--webpack` flag atau cukup jalankan `pnpm build` (default Next.js akan handle). Vercel sendiri tidak ada masalah.
3. **Google Fonts dihapus dari `layout.tsx`** karena sandbox build tidak bisa akses internet. Jika ingin menambahkan font, gunakan font lokal atau `next/font/local`.
4. **`pnpm-workspace.yaml`** sudah dikonfigurasi untuk allow build script dari Prisma dan esbuild (diperlukan agar `pnpm install` tidak gagal).
5. **Prisma versi 6** (bukan v7 atau v8-rc). Jangan upgrade sembarangan karena ada breaking changes.

---

---

## 🔁 Protokol Lanjut Sesi

**Kata kunci dari pemilik proyek: `lanjut`**

Setiap kali pemilik proyek mengetik **"lanjut"**, agen AI wajib:
1. **Baca seluruh file `HISTORYCHAT.md` ini terlebih dahulu** sebelum mengerjakan apapun.
2. Konfirmasi kepada pemilik proyek bahwa sudah membaca dan pahami konteks penuh.
3. Tanyakan apa yang ingin dikerjakan selanjutnya, atau lanjutkan dari bagian **"Yang Belum Dikerjakan"** di dokumen ini.

Tujuan: **mencegah agen AI lupa konteks, salah asumsi, atau mengulang pekerjaan yang sudah selesai.**

---

## 📅 Log Update Dokumen

| Tanggal | Pembaruan |
| :--- | :--- |
| 2026-11-28 | Dokumen dibuat. Fondasi proyek selesai 100%. Skills diinstal. Protokol "lanjut" ditetapkan. |

---

*Dokumen ini dibuat dan dikelola oleh agen AI — Antigravity IDE*
*Konversasi asli: session ID: a1a59e57-5789-4942-80b1-e6390eab31c2*
*Terakhir diupdate: 2026-11-28 pukul 22:20 WIB*
