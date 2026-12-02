'use client'

import { motion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { journeyEntries, type JourneyEntry, type JourneyKind, type Tone } from '@/lib/portfolio'
import { cn, toneStyles } from '@/lib/styles'

const kindMeta: Record<JourneyKind, { label: string; tone: Tone }> = {
  learning: { label: 'Learning', tone: 'silver' },
  frontend: { label: 'Frontend', tone: 'cyan' },
  fullstack: { label: 'Full-Stack', tone: 'violet' },
  internship: { label: 'Internship', tone: 'lime' },
  ai: { label: 'AI Engineering', tone: 'coral' },
  future: { label: 'Future Direction', tone: 'lime' },
}

export function Journey() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 70%', 'end 60%'] })

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative bg-navy/35 px-6 py-32 lg:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="04"
          label="Journey"
          id="journey-title"
          title={['THE EVOLUTION', 'OF A DEVELOPER.']}
          accent={['OF']}
        />

        <div ref={timelineRef} className="relative mt-24">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2"
          >
            <motion.div
              style={{ scaleY: scrollYProgress }}
              className="h-full origin-top bg-linear-to-b from-lime via-violet to-cyan"
            />
          </div>

          <ol className="grid gap-20 md:gap-28">
            {journeyEntries.map((entry, index) => (
              <JourneyItem key={entry.title} entry={entry} alignRight={index % 2 === 1} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function JourneyItem({ entry, alignRight }: { entry: JourneyEntry; alignRight: boolean }) {
  const meta = kindMeta[entry.kind]
  const tone = toneStyles[meta.tone]

  return (
    <li className="relative pl-14 md:pl-0">
      <span
        aria-hidden="true"
        className={cn('absolute left-[7px] top-3 size-3.5 -translate-x-1/2 rounded-full ring-4 ring-void md:left-1/2', tone.bg)}
      />
      <div className={cn('md:w-[44%]', alignRight && 'md:ml-[56%]')}>
        <Reveal>
          <p className="font-display text-7xl italic leading-none text-soft md:text-8xl">{entry.period}</p>
          <p className={cn('mt-6 font-mono text-xs uppercase tracking-[0.2em]', tone.text)}>{meta.label}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-soft">{entry.title}</h3>
          <p className="mt-4 text-silver">{entry.description}</p>
        </Reveal>
      </div>
    </li>
  )
}
