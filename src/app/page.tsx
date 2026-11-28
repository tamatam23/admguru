import DbStatusWidget from '@/components/DbStatusWidget'
import {
  GitBranch,
  Cloud,
  Database,
  Terminal,
  ExternalLink,
  Sparkles,
} from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold text-white shadow-md shadow-blue-500/20">
              AG
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">AdmGuru</h1>
              <p className="text-xs text-slate-500 dark:text-zinc-400">
                Sistem Administrasi Guru • Foundation Ready
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Siap Dideploy
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-10 space-y-10">
        {/* Hero Section */}
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-blue-50/40 p-8 shadow-sm dark:border-zinc-800 dark:from-zinc-900 dark:via-zinc-900/80 dark:to-blue-950/20">
          <div className="inline-flex items-center gap-2 rounded-lg bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            Fondasi Proyek Berhasil Dibangun
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-900 dark:text-white">
            Folder <span className="text-blue-600 dark:text-blue-400">admguru</span> Siap Terhubung
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
            Struktur dasar aplikasi sudah dikonfigurasi penuh dengan Next.js (App Router),
            Prisma ORM, skema PostgreSQL untuk data guru, dan siap di-push ke <strong>GitHub</strong>,{' '}
            <strong>Vercel</strong>, serta terhubung ke <strong>Neon Database</strong>.
          </p>
        </div>

        {/* 3 Pillars Connection Status */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* GitHub Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white dark:bg-zinc-800">
                  <GitBranch className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
                  Git Initialized
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">1. GitHub Repository</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                Git lokal sudah diinisialisasi pada branch <code className="text-xs bg-slate-100 dark:bg-zinc-800 px-1 py-0.5 rounded">main</code>. Tinggal hubungkan ke remote URL GitHub Anda.
              </p>
            </div>
            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-zinc-800">
              <span className="text-xs font-mono text-slate-500 dark:text-zinc-400 block truncate">
                git remote add origin ...
              </span>
            </div>
          </div>

          {/* Vercel Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white dark:bg-white dark:text-black">
                  <Cloud className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  Zero Config
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">2. Vercel Deployment</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                Otomatis mendeteksi Next.js. File <code className="text-xs bg-slate-100 dark:bg-zinc-800 px-1 py-0.5 rounded">vercel.json</code> & script build Prisma sudah disiapkan.
              </p>
            </div>
            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-zinc-800">
              <a
                href="https://vercel.com/new"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400"
              >
                Buka Vercel Import <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Neon Database Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <Database className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  Prisma 6 Setup
                </span>
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">3. Neon PostgreSQL</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
                Skema tabel <code className="text-xs bg-slate-100 dark:bg-zinc-800 px-1 py-0.5 rounded">User</code>, <code className="text-xs bg-slate-100 dark:bg-zinc-800 px-1 py-0.5 rounded">Profile</code>, dan <code className="text-xs bg-slate-100 dark:bg-zinc-800 px-1 py-0.5 rounded">Class</code> sudah siap di Prisma.
              </p>
            </div>
            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-zinc-800">
              <a
                href="https://console.neon.tech"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400"
              >
                Console Neon Tech <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Live DB Status Check Widget */}
        <DbStatusWidget />

        {/* Step-by-Step Connection Instructions */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-4 dark:border-zinc-800">
            <Terminal className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              Panduan Menghubungkan (GitHub, Vercel & Neon)
            </h3>
          </div>

          <div className="space-y-6 text-sm">
            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                1
              </div>
              <div className="space-y-2 flex-1">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Push ke GitHub
                </div>
                <p className="text-slate-600 dark:text-zinc-400">
                  Buat repository baru di GitHub (misal: <code>admguru</code>), lalu jalankan perintah berikut di terminal:
                </p>
                <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-400 space-y-1">
                  <div>git remote add origin https://github.com/[username-anda]/admguru.git</div>
                  <div>git branch -M main</div>
                  <div>git push -u origin main</div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                2
              </div>
              <div className="space-y-2 flex-1">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Hubungkan Neon Database
                </div>
                <p className="text-slate-600 dark:text-zinc-400">
                  Buka <a href="https://console.neon.tech" target="_blank" rel="noreferrer" className="text-blue-600 underline">Neon Console</a>, buat project/database, dan salin Connection String PostgreSQL.
                  Kemudian masukkan ke file <code>.env</code> lokal dan sinkronkan skema tabel:
                </p>
                <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-400 space-y-1">
                  <div className="text-slate-400"># Buka file .env lalu tempelkan DATABASE_URL Anda:</div>
                  <div>DATABASE_URL=&quot;postgresql://user:pass@ep-xyz-pooler.neon.tech/neondb?sslmode=require&quot;</div>
                  <div className="pt-2 text-slate-400"># Kirim skema tabel ke Neon DB:</div>
                  <div>pnpm db:push</div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-xs text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                3
              </div>
              <div className="space-y-2 flex-1">
                <div className="font-semibold text-slate-900 dark:text-white">
                  Deploy ke Vercel
                </div>
                <p className="text-slate-600 dark:text-zinc-400">
                  Buka dashboard Vercel, pilih <strong>Add New Project</strong> &rarr; Import repo <code>admguru</code> dari GitHub.
                  Pada bagian <strong>Environment Variables</strong>, tambahkan variabel berikut:
                </p>
                <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-emerald-400">
                  <div>DATABASE_URL = [Connection String Neon Anda]</div>
                </div>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  Klik <strong>Deploy</strong>. Vercel akan otomatis melakukan build dan menjalankan <code>prisma generate</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
