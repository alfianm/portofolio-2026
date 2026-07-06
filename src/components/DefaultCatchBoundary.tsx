import {
  ErrorComponent,
  Link,
  rootRouteId,
  useMatch,
  useRouter,
} from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'

export function DefaultCatchBoundary({ error }: ErrorComponentProps) {
  const router = useRouter()
  const isRoot = useMatch({
    strict: false,
    select: (state) => state.id === rootRouteId,
  })

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background px-6 text-center text-foreground">
      <p className="font-mono text-sm text-signal">$ system.error</p>
      <h1 className="font-display text-3xl font-bold">Ada yang tidak beres.</h1>
      <div className="max-w-lg rounded-lg border border-border bg-surface p-4 text-left">
        <ErrorComponent error={error} />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => router.invalidate()}
          className="rounded-md bg-signal px-4 py-2 font-medium text-white transition hover:opacity-90"
        >
          Coba lagi
        </button>
        {isRoot ? (
          <Link
            to="/"
            className="rounded-md border border-border px-4 py-2 font-medium transition hover:bg-surface"
          >
            Kembali ke Beranda
          </Link>
        ) : (
          <Link
            to="/"
            className="rounded-md border border-border px-4 py-2 font-medium transition hover:bg-surface"
            onClick={(e) => {
              e.preventDefault()
              window.history.back()
            }}
          >
            Kembali
          </Link>
        )}
      </div>
    </div>
  )
}
