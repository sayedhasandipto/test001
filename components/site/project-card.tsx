import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import type { Project, ProjectSize } from '@/lib/portfolio'
import { cn } from '@/lib/styles'

// Asymmetric corner radii act as image masks, varied per project.
const masks = [
  'rounded-[3rem_0.75rem_3rem_0.75rem]',
  'rounded-[0.75rem_3rem_0.75rem_3rem]',
  'rounded-[2rem_2rem_0.75rem_2rem]',
]

const placeholderGradients = [
  'from-violet/60 to-navy',
  'from-cyan/40 to-navy',
  'from-lime/30 to-navy',
  'from-coral/40 to-navy',
]

type ProjectCardProps = {
  project: Project
  number: number
  variant: ProjectSize
  className?: string
}

export function ProjectCard({ project, number, variant, className }: ProjectCardProps) {
  const numberLabel = String(number).padStart(2, '0')
  const headingId = `work-${numberLabel}`
  const isFeature = variant === 'feature'

  return (
    <Reveal className={cn('group', className)}>
      <article aria-labelledby={headingId} className="flex flex-col gap-6">
        <div
          className={cn(
            'relative overflow-hidden border border-white/10 bg-navy',
            masks[number % masks.length],
            isFeature ? 'aspect-[16/11]' : 'aspect-[4/5]',
          )}
        >
          <ProjectMedia project={project} index={number} />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 top-2 font-display text-[9rem] italic leading-none text-soft/10 transition-colors duration-500 group-hover:text-lime/25"
          >
            {numberLabel}
          </span>
          <span className="pointer-events-none absolute bottom-5 right-5 flex translate-y-4 items-center gap-2 rounded-full bg-lime px-4 py-2 font-mono text-xs text-void opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View case study
            <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </span>
        </div>

        <div className={cn('flex flex-col gap-4', !isFeature && 'lg:pl-10')}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan">{project.kicker}</p>
          <h3
            id={headingId}
            className={cn(
              'font-semibold tracking-[-0.035em] text-soft',
              isFeature ? 'text-4xl leading-[0.95] lg:text-6xl' : 'text-3xl',
            )}
          >
            {project.title}
          </h3>
          <p className="max-w-prose text-silver">{project.description}</p>
          <ul aria-label="Technologies" className="flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-silver">
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-6 pt-2 text-sm font-semibold">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-soft underline-offset-4 hover:text-lime hover:underline"
            >
              Live demo
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-soft underline-offset-4 hover:text-lime hover:underline"
            >
              GitHub repository
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function ProjectMedia({ project, index }: { project: Project; index: number }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        sizes="(min-width: 1024px) 60vw, 90vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={`${project.title} screenshot placeholder`}
      className={cn(
        'absolute inset-0 bg-linear-to-br transition duration-700 group-hover:scale-105',
        placeholderGradients[index % placeholderGradients.length],
      )}
    >
      <div className="absolute inset-8 rounded-2xl border border-white/10 bg-void/40 p-5 backdrop-blur-sm">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-soft/30" />
          <span className="size-2 rounded-full bg-soft/20" />
          <span className="size-2 rounded-full bg-soft/10" />
        </div>
        <div className="mt-8 h-3 w-1/2 rounded bg-soft/15" />
        <div className="mt-3 h-3 w-1/3 rounded bg-soft/10" />
        <p className="absolute bottom-5 left-5 font-mono text-[11px] text-silver">Screenshot placeholder</p>
      </div>
    </div>
  )
}
