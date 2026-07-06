import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Gabungkan class Tailwind dengan aman (dedupe + merge konflik). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
