import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'

export function NotFound({ children }: { children?: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-5 bg-background px-6 text-center text-foreground">
      <p className="font-mono text-sm text-signal">$ cat page &rarr; 404</p>
      <h1 className="font-display text-5xl font-bold">Halaman tidak ditemukan</h1>
      <div className="max-w-md text-muted">
        {children ?? <p>Rute yang kamu tuju tidak ada atau sudah dipindahkan.</p>}
      </div>
      <Link
        to="/"
        className="rounded-md bg-signal px-5 py-2.5 font-medium text-white transition hover:opacity-90"
      >
        Kembali ke Beranda
      </Link>
    </div>
  )
}
