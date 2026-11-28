import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  const dbUrl = process.env.DATABASE_URL || ''

  if (!dbUrl || dbUrl.includes('placeholder')) {
    return NextResponse.json(
      {
        status: 'warning',
        message: 'DATABASE_URL belum dikonfigurasi dengan URL Neon PostgreSQL Anda.',
        tip: 'Salin Connection String dari console.neon.tech dan masukkan ke file .env (atau di Environment Variables Vercel).',
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    )
  }

  const startTime = Date.now()
  try {
    // Jalankan query sederhana ke PostgreSQL Neon
    const result = await db.$queryRaw`SELECT 1 as connected, NOW() as server_time;`
    const latency = Date.now() - startTime

    return NextResponse.json({
      status: 'connected',
      message: 'Koneksi ke Neon Database PostgreSQL berhasil!',
      latencyMs: latency,
      data: result,
      timestamp: new Date().toISOString(),
    })
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown database error'
    return NextResponse.json(
      {
        status: 'error',
        message: 'Gagal terhubung ke Neon Database.',
        error: errorMessage,
        tip: 'Pastikan connection string Neon memiliki "?sslmode=require" dan password akun Neon benar.',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    )
  }
}
