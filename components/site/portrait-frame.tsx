import Image from 'next/image'
import { portrait } from '@/lib/portfolio'
import { cn } from '@/lib/styles'

type PortraitFrameProps = {
  className?: string
  priority?: boolean
  sizes?: string
}

export function PortraitFrame({ className, priority = false, sizes }: PortraitFrameProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-navy', className)}>
      {portrait.src ? (
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          priority={priority}
          sizes={sizes ?? '(min-width: 1024px) 40vw, 90vw'}
          className="object-cover object-top"
        />
      ) : (
        <div
          role="img"
          aria-label={portrait.alt}
          className="absolute inset-0 grid place-items-center"
          style={{
            background:
              'radial-gradient(circle at 50% 30%, rgb(136 87 255 / 0.45), transparent 60%), linear-gradient(160deg, #14172b, #09090f)',
          }}
        >
          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver">Portrait slot</span>
            <span className="font-display text-3xl italic text-soft">Your photo here</span>
            <span className="max-w-64 font-mono text-[11px] leading-relaxed text-silver/80">
              Set portrait.src in lib/portfolio.ts to a file in /public.
            </span>
          </div>
        </div>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-void/70 via-transparent to-transparent" />
    </div>
  )
}
