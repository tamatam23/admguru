'use client'

import { useState } from 'react'
import { Database, CheckCircle2, AlertTriangle, XCircle, RefreshCw, Server, ArrowRight } from 'lucide-react'

interface CheckResponse {
  status: 'connected' | 'warning' | 'error'
  message: string
  latencyMs?: number
  tip?: string
  error?: string
}

export default function DbStatusWidget() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CheckResponse | null>(null)

  const testConnection = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/db-check')
      const data: CheckResponse = await res.json()
      setResult(data)
    } catch {
      setResult({
        status: 'error',
        message: 'Gagal menghubungi endpoint /api/db-check',
        tip: 'Pastikan server development lokal berjalan.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Database className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Status Koneksi Neon Database</h3>
            <p className="text-sm text-slate-500 dark:text-zinc-400">
              Uji koneksi langsung ke PostgreSQL Neon Anda
            </p>
          </div>
        </div>

        <button
          onClick={testConnection}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-slate-800 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          {loading ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              Memeriksa...
            </>
          ) : (
            <>
              <Server className="h-4 w-4" />
              Test Koneksi DB
            </>
          )}
        </button>
      </div>

      {result && (
        <div className="mt-5 rounded-xl border p-4 text-sm transition-all duration-200">
          {result.status === 'connected' && (
            <div className="border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-300">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <div className="font-semibold">{result.message}</div>
                  <div className="mt-1 text-xs text-emerald-700 dark:text-emerald-400">
                    Latency query Neon: <span className="font-mono font-bold">{result.latencyMs} ms</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {result.status === 'warning' && (
            <div className="border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-300">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <div className="font-semibold">{result.message}</div>
                  {result.tip && (
                    <div className="mt-1 text-xs text-amber-800 dark:text-amber-400">
                      <strong>Langkah:</strong> {result.tip}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {result.status === 'error' && (
            <div className="border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
              <div className="flex items-start gap-3">
                <XCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-rose-600 dark:text-rose-400" />
                <div>
                  <div className="font-semibold">{result.message}</div>
                  {result.error && (
                    <div className="mt-1 rounded bg-black/5 p-2 font-mono text-xs dark:bg-black/30">
                      {result.error}
                    </div>
                  )}
                  {result.tip && (
                    <div className="mt-2 text-xs text-rose-800 dark:text-rose-400">
                      <strong>Saran:</strong> {result.tip}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
