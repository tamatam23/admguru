---
name: fullstack-nextjs-foundation
description: >
  SOP setup fondasi proyek fullstack milik tamatam23. Gunakan skill ini setiap kali
  memulai proyek web baru. Skill ini mencakup seluruh prosedur standar dari inisialisasi
  Next.js, koneksi GitHub + Vercel + Neon Database, instalasi Prisma ORM, hingga pemasangan
  skill desain Impeccable dan Emil Kowalski. Aktifkan skill ini ketika user berkata
  "buat proyek baru", "setup fondasi proyek", "ikuti SOP proyek saya", atau sejenisnya.
version: 1.0.0
author: tamatam23
---

# SOP Fondasi Proyek Fullstack — tamatam23

Skill ini adalah **prosedur operasional standar (SOP)** untuk membangun fondasi proyek web
fullstack milik `tamatam23`. Baca seluruh skill ini sebelum mengerjakan apapun.
Jangan skip langkah. Kerjakan berurutan kecuali disebutkan bisa paralel.

---

## Prinsip Kerja

- **Kerjakan tuntas per tahap.** Jangan lanjut ke tahap berikutnya sebelum tahap sebelumnya
  terkonfirmasi berhasil (build lulus, koneksi DB terbukti, push ke GitHub berhasil).
- **Selalu bypass sandbox untuk perintah instalasi pnpm** (pnpm install, pnpm add, dll).
- **Jangan gunakan npm atau yarn.** Package manager yang digunakan adalah **pnpm**.
- **Jangan gunakan Google Fonts via `next/font/google`** — sandbox tidak ada akses internet
  saat build. Hapus atau ganti dengan font lokal / system font.
- **Jangan gunakan Turbopack saat build lokal di Windows** — ada bug symlink pnpm.
  Gunakan `--webpack` flag jika perlu test build lokal, atau biarkan Vercel yang build.
- **Semua secret (DATABASE_URL, API key) TIDAK BOLEH di-push ke GitHub.**
  Sudah ada di `.gitignore` tapi pastikan selalu.

---

## Tahap 1 — Siapkan Proyek Next.js

### 1.1 Scaffold Proyek
```bash
# Jalankan di folder tujuan proyek
pnpm dlx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-pnpm --yes
```

### 1.2 Verifikasi Struktur
Setelah selesai, folder harus memiliki:
- `src/app/page.tsx`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `next.config.ts`
- `package.json` (dengan `"packageManager": "pnpm@..."`)
- `tsconfig.json`, `tailwind.config.ts`

### 1.3 Hapus Google Fonts dari layout.tsx
Hapus import `Geist` dan `Geist_Mono` dari `next/font/google`.
Ganti dengan layout minimal tanpa font dependency eksternal:

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '[Nama Proyek]',
  description: '[Deskripsi proyek]',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  )
}
```

### 1.4 Izinkan Build Script pnpm
Edit `pnpm-workspace.yaml` agar Prisma dan esbuild boleh menjalankan build script:

```yaml
# pnpm-workspace.yaml
allowBuilds:
  sharp: false
  unrs-resolver: false
  prisma: true
  "@prisma/client": true
  "@prisma/engines": true
  esbuild: true
```

---

## Tahap 2 — Pasang Prisma ORM + Koneksi Neon Database

### 2.1 Install Prisma
```bash
# WAJIB bypass sandbox (instalasi pnpm)
pnpm add @prisma/client; pnpm add -D prisma
```

### 2.2 Jalankan pnpm install untuk generate Prisma Client
```bash
# WAJIB bypass sandbox
pnpm install
```
Konfirmasi output mengandung: `✔ Generated Prisma Client`

### 2.3 Tambahkan Scripts ke package.json
```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint",
  "postinstall": "prisma generate",
  "db:push": "prisma db push",
  "db:migrate": "prisma migrate dev",
  "db:studio": "prisma studio",
  "db:generate": "prisma generate"
}
```

### 2.4 Buat Prisma Schema
Buat file `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DATABASE_URL_UNPOOLED")
}

// Tambahkan model sesuai kebutuhan proyek
```

> **Penting:** Gunakan `directUrl` agar migrasi Prisma tidak melalui connection pooler
> (Neon pooler tidak mendukung beberapa operasi DDL).

### 2.5 Buat Prisma Client Singleton
Buat file `src/lib/db.ts`:

```typescript
import { PrismaClient } from '@prisma/client'

const prismaClientSingleton = () => {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  })
}

declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton> | undefined
} & typeof global

export const db = globalThis.prismaGlobal ?? prismaClientSingleton()

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = db

export default db
```

### 2.6 Buat File .env
Buat `.env` di root proyek:

```env
# Pooled connection (untuk runtime serverless Vercel)
DATABASE_URL="postgresql://[user]:[password]@[ep-xyz-pooler.region.aws.neon.tech]/[dbname]?sslmode=require&channel_binding=require"

# Direct connection (untuk migrasi Prisma)
DATABASE_URL_UNPOOLED="postgresql://[user]:[password]@[ep-xyz.region.aws.neon.tech]/[dbname]?sslmode=require&channel_binding=require"

NEXT_PUBLIC_APP_NAME="[Nama Proyek]"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Buat juga `.env.example` dengan format yang sama tapi value-nya diganti placeholder.

### 2.7 Update .gitignore
Pastikan `.gitignore` mengandung baris ini (jangan sampai `.env` ter-push ke GitHub):

```
.env*
!.env.example
```

### 2.8 Instruksikan User Mengisi DATABASE_URL
Minta user membuka [console.neon.tech](https://console.neon.tech), membuat project baru,
lalu menyalin **Pooled connection string** dan **Direct connection string** ke file `.env`.
Format yang diinginkan Neon ada di tab **Prisma** atau **.env** di halaman Connection Details.

### 2.9 Push Skema ke Neon DB
```bash
# WAJIB bypass sandbox (butuh akses internet ke Neon)
pnpm db:push
```
Konfirmasi output: `Your database is now in sync with your Prisma schema.`

---

## Tahap 3 — Konfigurasi Vercel

### 3.1 Buat vercel.json
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs"
}
```

### 3.2 Pastikan postinstall ada di package.json
Script `"postinstall": "prisma generate"` di `package.json` wajib ada.
Ini memastikan Vercel otomatis generate Prisma Client saat build cloud.

### 3.3 Instruksikan User Setup Vercel
Panduan untuk user:
1. Buka [vercel.com/new](https://vercel.com/new)
2. Import repo GitHub yang sudah dipush
3. Di bagian **Environment Variables**, tambahkan:
   - `DATABASE_URL` → Pooled connection string Neon
   - `DATABASE_URL_UNPOOLED` → Direct connection string Neon
   - Variabel lain sesuai kebutuhan proyek
4. Klik **Deploy**

---

## Tahap 4 — Git Repository & Commit

### 4.1 Pastikan Git sudah init & Branch bernama main
```bash
git branch -M main
```

### 4.2 Tambahkan Remote GitHub
```bash
git remote add origin https://github.com/[username]/[nama-repo].git
```

### 4.3 Commit Awal dan Push
```bash
git add .
git commit -m "feat: initialize [nama-proyek] foundation with Next.js, Prisma, Neon DB, and Vercel config"
git push -u origin main
```

> **Catatan:** Push ke GitHub butuh akses internet dan autentikasi browser.
> Jalankan bypass sandbox atau minta user jalankan manual di terminal mereka.

---

## Tahap 5 — Pasang Frontend Skills

### 5.1 Install Impeccable (Design Quality Tool)
```bash
# WAJIB bypass sandbox (download binary impeccable)
npx impeccable install -y --project
```
Konfirmasi: `Installed impeccable into: .agent, .gemini (project)`

### 5.2 Install Emil Kowalski Skills (Motion & Design Engineering)
```bash
# WAJIB bypass sandbox (clone dari GitHub emilkowalski/skills)
npx skills@latest add emilkowalski/skills -y --all
```
Konfirmasi: 20 skill terinstal di `.agents/skills/`, `.claude/skills/`, `agent/skills/`

### 5.3 Commit Skills ke Git
```bash
# WAJIB bypass sandbox (git push butuh internet)
git add .
git commit -m "feat: add Impeccable and Emil Kowalski frontend design skills"
git push origin main
```

---

## Tahap 6 — Verifikasi Akhir

Sebelum menyatakan fondasi selesai, lakukan checklist ini:

| Verifikasi | Perintah | Hasil yang Diharapkan |
| :--- | :--- | :--- |
| Build produksi lulus | `pnpm build --webpack` | Exit code 0, tidak ada error |
| Prisma Client ter-generate | Lihat output `pnpm install` | `✔ Generated Prisma Client` |
| Skema DB sinkron | `pnpm db:push` (bypass) | `Your database is now in sync` |
| Git status bersih | `git status` | `nothing to commit, working tree clean` |
| Push ke GitHub berhasil | `git log --oneline -3` | Commit terbaru muncul |
| Skills terinstal | `ls .agents/skills/` | Folder skill Emil Kowalski terlihat |

---

## Tahap 7 — Buat Dokumen Handoff

### 7.1 Buat HISTORYCHAT.md
Setelah semua selesai, buat `HISTORYCHAT.md` di root proyek yang merangkum:
- Stack teknis yang dipakai
- URL GitHub, Vercel, dan Neon
- File-file penting dan lokasinya
- Apa yang sudah dikerjakan dan apa yang belum
- Perintah-perintah utama untuk referensi agen berikutnya
- Hal-hal penting/peringatan khusus proyek ini

Commit dan push `HISTORYCHAT.md` ke GitHub.

---

## Referensi Cepat: Perintah Utama

```bash
# Dev server lokal
pnpm dev

# Build produksi (gunakan webpack di lokal Windows karena bug Turbopack symlink pnpm)
pnpm build --webpack

# Sinkronisasi skema Prisma ke database
pnpm db:push       # (bypass sandbox, butuh internet)

# Lihat isi tabel database via browser
pnpm db:studio

# Push perubahan ke GitHub (bypass sandbox, butuh internet)
git add .
git commit -m "..."
git push origin main
```

---

## Stack Teknologi Standar

| Layer | Teknologi | Versi |
| :--- | :--- | :--- |
| Framework | Next.js (App Router) | 16.x |
| UI Library | React | 19.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.x |
| ORM | Prisma | 6.x (bukan v7/v8) |
| Database | PostgreSQL via Neon (serverless) | — |
| Deployment | Vercel | — |
| Version Control | GitHub | — |
| Package Manager | pnpm | 12.x |
| Design Quality | Impeccable | 4.11.x |
| Motion & Polish | Emil Kowalski Skills | 20 skills |

---

## Peringatan Penting (Jangan Sampai Lupa)

> [!CAUTION]
> File `.env` TIDAK BOLEH di-push ke GitHub. Berisi credential database aktif.
> Pastikan `.gitignore` mengandung `.env*` dengan pengecualian `.env.example`.

> [!WARNING]
> Jangan upgrade Prisma sembarangan. Versi 7 dan 8-rc punya breaking changes besar
> yang bisa merusak integrasi dengan Next.js 16 dan konfigurasi pnpm yang ada.

> [!WARNING]
> Build Turbopack (`pnpm build` default) di Windows dengan pnpm bisa gagal karena
> masalah symlink junction point. Gunakan `pnpm build --webpack` untuk test build lokal.
> Di Vercel tidak ada masalah ini.

> [!NOTE]
> `pnpm db:push` dan `git push` memerlukan akses internet (bypass sandbox).
> `pnpm install` dan `pnpm add` juga wajib bypass sandbox di Windows.

> [!NOTE]
> Gunakan `DATABASE_URL_UNPOOLED` sebagai `directUrl` di `schema.prisma`.
> Neon connection pooler tidak mendukung beberapa operasi DDL (create table, alter table)
> yang dibutuhkan oleh `prisma db push` dan `prisma migrate`.

---

## Langkah Setelah Fondasi Selesai

Setelah semua tahap di atas selesai dan terverifikasi, lanjutkan ke:

1. **`/impeccable init`** → Jalankan untuk menginisialisasi konteks produk dan
   membuat `PRODUCT.md`. Lakukan ini sebelum membuat UI apapun.
2. **Kumpulkan referensi desain** → Minta user membawa referensi visual (screenshot,
   link Dribbble/Figma/website inspirasi) sebelum mulai slicing.
3. **Buat `DESIGN.md`** → Gunakan skill Impeccable untuk mendokumentasikan design system
   (warna, tipografi, spacing, komponen) berdasarkan referensi dari user.
4. **Mulai slicing komponen** → Gunakan kombinasi skill Impeccable + Emil Kowalski untuk
   membangun komponen dengan standar kualitas tinggi (motion, micro-interactions, polish).
