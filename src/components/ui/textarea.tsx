import { forwardRef, type TextareaHTMLAttributes } from 'react'
import { cn } from '~/utils/cn'

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'flex min-h-28 w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm transition-colors',
      'placeholder:text-muted/70 resize-y',
      'focus-visible:border-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
      'disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  />
))
Textarea.displayName = 'Textarea'
