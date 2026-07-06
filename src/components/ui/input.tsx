import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '~/utils/cn'

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'flex h-11 w-full rounded-md border border-border bg-background px-3.5 py-2 text-sm text-foreground shadow-sm transition-colors',
        'placeholder:text-muted/70',
        'focus-visible:border-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  ),
)
Input.displayName = 'Input'
