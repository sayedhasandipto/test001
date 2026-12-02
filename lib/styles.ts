import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Tone } from '@/lib/portfolio'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Full class names are listed so Tailwind can detect them.
export const toneStyles: Record<Tone, { text: string; bg: string; border: string; hex: string }> = {
  cyan: { text: 'text-cyan', bg: 'bg-cyan', border: 'border-cyan', hex: '#55E6FF' },
  violet: { text: 'text-violet', bg: 'bg-violet', border: 'border-violet', hex: '#8857FF' },
  lime: { text: 'text-lime', bg: 'bg-lime', border: 'border-lime', hex: '#D7FF64' },
  coral: { text: 'text-coral', bg: 'bg-coral', border: 'border-coral', hex: '#FF786B' },
  silver: { text: 'text-silver', bg: 'bg-silver', border: 'border-silver', hex: '#9696AA' },
}
