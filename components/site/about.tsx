import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { PortraitFrame } from '@/components/site/portrait-frame'
import { SectionHeading } from '@/components/site/section-heading'
import { about } from '@/lib/portfolio'

const QUICK_FACTS = [
  { label: 'Background', value: 'Humanities → Self-Taught Dev' },
  { label: 'Specialty', value: 'Frontend & Full-Stack' },
  { label: 'Focus', value: 'AI-Powered Products' },
] as const

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative border-t border-white/[0.06] bg-[#0b0b0c] px-6 py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Clean Portrait + Philosophy Quote */}
        <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5">
          <Reveal>
            <div className="relative ml-auto aspect-[3/4] w-[88%]">
              <div
                aria-hidden="true"
                className="absolute -left-5 -top-5 size-full rounded-[2.5rem] border border-[#22d3ee]/35"
              />
              <PortraitFrame className="size-full shadow-2xl" />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <figure className="glass-panel relative z-10 -mt-16 max-w-xs rounded-3xl p-6 shadow-2xl lg:-ml-6">
              <blockquote className="font-display text-2xl italic leading-snug text-slate-100 sm:text-3xl">
                {about.philosophy.opening}{' '}
                <span className="text-[#a3e635]">{about.philosophy.closing}</span>
              </blockquote>
              <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                Personal philosophy
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Right Column: Clean, Uncluttered Editorial Bio */}
        <div className="lg:col-span-7">
          <SectionHeading
            index="01"
            label="About"
            id="about-title"
            title={about.title}
            accent={['BEYOND']}
          />

          <div className="mt-10 space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <Reveal key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          {/* Clean Key Facts (no nested boxes) */}
          <dl className="mt-10 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-slate-500">{fact.label}</dt>
                <dd className="mt-1.5 text-sm font-medium text-slate-100">{fact.value}</dd>
              </div>
            ))}
          </dl>

          {/* Clean Interests & Action */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
            <ul aria-label="Interests" className="flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-white/10 px-4 py-1.5 font-mono text-xs text-slate-300"
                >
                  {interest}
                </li>
              ))}
            </ul>

            <a
              href="#work"
              className="group inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#a3e635] transition hover:brightness-125"
            >
              <span>Explore Work</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:rotate-45"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
