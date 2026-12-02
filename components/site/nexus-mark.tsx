import { profile } from '@/lib/portfolio'
import { cn } from '@/lib/styles'

export function NexusMark({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('relative grid size-10 shrink-0 place-items-center', className)}>
      <span className="absolute inset-0 rounded-full border border-white/20" />
      <span className="absolute inset-0 animate-orbit" style={{ animationDuration: '12s' }}>
        <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime" />
      </span>
      <span className="font-mono text-xs font-medium tracking-tight text-soft">{profile.initials}</span>
    </span>
  )
}
