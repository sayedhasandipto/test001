import { Reveal } from '@/components/motion/reveal'
import { PortraitFrame } from '@/components/site/portrait-frame'
import { SectionHeading } from '@/components/site/section-heading'
import { about } from '@/lib/portfolio'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative px-6 py-32 lg:py-44">
      <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-5 lg:mt-32">
          <Reveal>
            <div className="relative ml-auto aspect-[3/4] w-[80%] lg:w-[88%]">
              <div aria-hidden="true" className="absolute -left-6 -top-6 size-full rounded-[2.5rem] border border-cyan/40" />
              <PortraitFrame className="size-full" />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <figure className="glass-panel relative -mt-16 max-w-xs rounded-3xl p-6 lg:-ml-12">
              <blockquote className="font-display text-3xl italic leading-tight text-soft">
                {about.philosophy.opening} <span className="text-lime">{about.philosophy.closing}</span>
              </blockquote>
              <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
                Personal philosophy
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading index="01" label="About" id="about-title" title={about.title} accent={['BEYOND']} />

          <div className="mt-12 grid gap-6 text-lg leading-relaxed text-silver">
            {about.paragraphs.map((paragraph) => (
              <Reveal key={paragraph}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <ul aria-label="Interests" className="mt-12 flex flex-wrap gap-2">
            {about.interests.map((interest) => (
              <li key={interest} className="rounded-full border border-white/10 px-4 py-2 font-mono text-xs text-silver">
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
