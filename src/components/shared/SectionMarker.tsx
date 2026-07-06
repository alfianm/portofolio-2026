import { cn } from '~/utils/cn'

type Tone = 'signal' | 'flux' | 'ember'

const dot: Record<Tone, string> = {
  signal: 'bg-signal',
  flux: 'bg-flux',
  ember: 'bg-ember',
}
const text: Record<Tone, string> = {
  signal: 'text-signal',
  flux: 'text-flux',
  ember: 'text-ember',
}

/**
 * Penanda section bergaya terminal (motif signature): titik node + label monospace + garis konektor.
 */
export function SectionMarker({
  label,
  tone = 'signal',
  className,
}: {
  label: string
  tone?: Tone
  className?: string
}) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <span className={cn('relative flex h-2 w-2 shrink-0')}>
        <span className={cn('absolute inline-flex h-full w-full rounded-full opacity-60', dot[tone])} />
        <span className={cn('relative inline-flex h-2 w-2 rounded-full', dot[tone])} />
      </span>
      <span className={cn('font-mono text-sm tracking-tight', text[tone])}>{label}</span>
      <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
    </div>
  )
}
