import type { HTMLAttributes } from 'react'
import { cn } from '~/utils/cn'

type Tone = 'signal' | 'flux' | 'ember' | 'neutral'

const tones: Record<Tone, string> = {
  signal: 'border-signal/30 bg-signal/10 text-signal',
  flux: 'border-flux/30 bg-flux/10 text-flux',
  ember: 'border-ember/30 bg-ember/10 text-ember',
  neutral: 'border-border bg-surface-2 text-muted',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone
}

export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs font-medium leading-none',
        tones[tone],
        className,
      )}
      {...props}
    />
  )
}
