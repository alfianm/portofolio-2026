import type { LabelHTMLAttributes } from 'react'
import { cn } from '~/utils/cn'

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        'mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-muted',
        className,
      )}
      {...props}
    />
  )
}
