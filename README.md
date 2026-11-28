# AdmGuru - Sistem Administrasi Guru

Fondasi aplikasi manajemen administrasi guru berbasis web, dibangun menggunakan Next.js (App Router), Prisma ORM, PostgreSQL (Neon Database), dan siap dideploy ke Vercel serta di-push ke GitHub.

---

## 🚀 Fitur Fondasi & Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS
- **Database**: Neon Serverless PostgreSQL
- **ORM**: Prisma ORM (lengkap dengan skema `User`, `Profile`, `Class`)
- **Deployment**: Vercel Ready (dengan skrip `postinstall: prisma generate` & `vercel.json`)
- **Version Control**: Git (branch `main`)

---

## 🛠️ Langkah Menghubungkan ke 3 Layanan

### 1. Hubungkan ke GitHub
Folder ini sudah diinisialisasi sebagai repository Git lokal.
1. Buka [GitHub](https://github.com/new) dan buat repository baru bernama `admguru` (kosongkan tanpa README/license).
2. Di terminal, jalankan perintah berikut:
   ```bash
   git remote add origin https://github.com/USERNAME_ANDA/admguru.git
   git branch -M main
   git push -u origin main
   ```

---

### 2. Hubungkan ke Neon Database (PostgreSQL)
1. Buka [Neon Console](https://console.neon.tech/) dan buat database/projek baru (misal: `admguru-db`).
2. Di dashboard Neon, salin **Connection String** (pilih mode *Pooled* connection string):
   ```
   postgresql://[user]:[password]@[ep-xyz-pooler.region.aws.neon.tech]/neondb?sslmode=require
   ```
3. Buka file `.env` di proyek ini, dan ganti nilai `DATABASE_URL`:
   ```env
   DATABASE_URL="postgresql://[user]:[password]@[ep-xyz-pooler.region.aws.neon.tech]/neondb?sslmode=require"
   ```
4. Kirim skema tabel ke Neon DB dengan menjalankan:
   ```bash
   pnpm db:push
   ```
5. Untuk melihat database via GUI di browser:
   ```bash
   pnpm db:studio
   ```

---

### 3. Deploy ke Vercel
1. Buka [Vercel Dashboard](https://vercel.com/new).
2. Klik **Import** pada repository `admguru` dari akun GitHub Anda.
3. Di bagian **Environment Variables**, tambahkan:
   - **Key**: `DATABASE_URL`
   - **Value**: `[Connection String Neon Anda]`
4. Klik **Deploy**.
5. Vercel akan otomatis membangun Next.js dan menjalankan `prisma generate`.

---

## 📦 Perintah Utama (Scripts)

| Perintah | Keterangan |
| :--- | :--- |
| `pnpm dev` | Menjalankan server development lokal di `http://localhost:3000` |
| `pnpm build` | Melakukan compile dan build produksi |
| `pnpm start` | Menjalankan build produksi secara lokal |
| `pnpm db:push` | Menyinkronkan perubahan skema Prisma ke Neon PostgreSQL |
| `pnpm db:migrate` | Membuat dan menjalankan migrasi database Prisma |
| `pnpm db:studio` | Membuka Prisma Studio GUI untuk mengelola data tabel |
| `pnpm db:generate`| Mengenerate ulang Prisma Client TypeScript |
