import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AdmGuru - Sistem Administrasi Guru',
  description: 'Aplikasi manajemen administrasi guru modern terhubung ke GitHub, Vercel, dan Neon Database',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-slate-50 dark:bg-zinc-950">
        {children}
      </body>
    </html>
  )
}
