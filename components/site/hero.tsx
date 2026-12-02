import { ArrowUpRight } from 'lucide-react'
import { SplitText } from '@/components/motion/split-text'
import { Magnetic } from '@/components/motion/magnetic'
import { Reveal } from '@/components/motion/reveal'
import { HeroVisual } from '@/components/site/hero-visual'
import { heroTitle, profile } from '@/lib/portfolio'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-6 pb-24 pt-32 sm:pt-36"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="relative z-10 lg:col-span-7">
          <Reveal>
            <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-glass/40 px-4 py-2 font-mono text-xs text-silver">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-lime" />
              </span>
              {profile.availability}
            </p>
          </Reveal>

          <h1
            id="hero-title"
            className="mt-8 font-sans text-[clamp(3.25rem,6.8vw,6.5rem)] font-bold uppercase leading-[0.86] tracking-[-0.05em] text-soft"
          >
            <SplitText lines={heroTitle} accent={['THE']} />
          </h1>

          <Reveal delay={0.4}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-silver">{profile.heroSupport}</p>
          </Reveal>

          <Reveal delay={0.5}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-void transition hover:brightness-110"
                >
                  Explore Projects
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-white/20 px-6 py-3.5 font-semibold text-soft transition-colors hover:border-violet hover:text-violet"
                >
                  Contact
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.6}>
            <p className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-silver">
              {profile.name} / {profile.heroRole}
            </p>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <HeroVisual />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-silver transition-colors hover:text-soft lg:left-12"
      >
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-bounce bg-lime" />
        </span>
        Scroll to explore
      </a>
    </section>
  )
}
