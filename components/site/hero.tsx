'use client'

import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { type PointerEvent, useState } from 'react'
import { Magnetic } from '@/components/motion/magnetic'
import { Reveal } from '@/components/motion/reveal'
import { SplitText } from '@/components/motion/split-text'
import { HeroVisual } from '@/components/site/hero-visual'
import { heroTitle, profile } from '@/lib/portfolio'

export function Hero() {
  const [spotlight, setSpotlight] = useState({ x: 35, y: 42 })
  const prefersReducedMotion = useReducedMotion()

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    setSpotlight({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#0b0b0c] px-6 pb-20 pt-28 sm:pt-32"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, black 30%, transparent 100%)',
        }}
      />

      {/* Interactive Pointer Spotlight + Editorial Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(620px circle at ${spotlight.x}% ${spotlight.y}%, rgba(34, 211, 238, 0.08), transparent 65%), radial-gradient(50% 45% at 80% 25%, rgba(192, 132, 252, 0.14), transparent 70%)`,
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Pure Monumental Editorial Luxury */}
        <div className="relative z-10 lg:col-span-7">
          <Reveal>
            <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-300 backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-lime" />
              </span>
              {profile.availability}
            </p>
          </Reveal>

          <h1
            id="hero-title"
            className="mt-8 font-sans text-[clamp(3.15rem,6.4vw,6.25rem)] font-bold uppercase leading-[0.87] tracking-[-0.05em] text-soft"
          >
            <SplitText lines={heroTitle} accent={['THE']} />
          </h1>

          <Reveal delay={0.35}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">{profile.heroSupport}</p>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-lime px-7 py-3.5 text-base font-semibold text-void shadow-[0_0_32px_-8px_rgba(215,255,100,0.65)] transition hover:brightness-110"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:rotate-45"
                  />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-base font-semibold text-soft backdrop-blur-md transition-colors hover:border-[#22d3ee]/60 hover:text-[#22d3ee]"
                >
                  Contact
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              <span className="text-slate-200">{profile.name}</span>
              <span aria-hidden="true" className="text-white/20">
                /
              </span>
              <span>{profile.heroRole}</span>
            </div>
          </Reveal>
        </div>

        {/* Right Column: 3D-Tilting Celestial Portrait Sculpture */}
        <div className="relative lg:col-span-5">
          <HeroVisual />
        </div>
      </div>

      {/* Bottom Edge Cue & Brand Stamp */}
      <div className="pointer-events-none absolute inset-x-6 bottom-6 mx-auto flex max-w-7xl items-end justify-between lg:inset-x-12">
        <a
          href="#about"
          className="pointer-events-auto flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-silver transition-colors hover:text-soft"
        >
          <span className="relative h-10 w-px overflow-hidden bg-white/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-bounce bg-lime" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500 sm:block">
          {profile.brand} · Creative Engineering
        </span>
      </div>
    </section>
  )
}
