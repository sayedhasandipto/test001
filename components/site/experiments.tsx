'use client'

import { useReducedMotion } from 'motion/react'
import { useRef, type PointerEvent, type ReactNode } from 'react'
import { SectionHeading } from '@/components/site/section-heading'
import { experiments, type Experiment } from '@/lib/portfolio'
import { cn, toneStyles } from '@/lib/styles'

const GRID_COLUMNS = 12
const GRID_ROWS = 8
const DOT_COUNT = GRID_COLUMNS * GRID_ROWS
const INFLUENCE_RADIUS = 180
const WAVE_COUNT = 14

const moduleLayouts = ['lg:col-span-7', 'lg:col-span-5 lg:mt-16', 'lg:col-span-5', 'lg:col-span-7 lg:mt-16']

export function Experiments() {
  return (
    <section id="lab" aria-labelledby="lab-title" className="relative px-6 py-32 lg:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="05"
          label="Experiments"
          id="lab-title"
          title={['IDEAS IN', 'EXPERIMENTAL MODE.']}
          accent={['EXPERIMENTAL']}
        />
        <p className="mt-8 max-w-xl text-silver">Small studies and concepts. None of them are production projects.</p>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {experiments.map((experiment, index) => (
            <ExperimentModule key={experiment.id} experiment={experiment} className={moduleLayouts[index]}>
              {renderVisual(experiment.id)}
            </ExperimentModule>
          ))}
        </div>
      </div>
    </section>
  )
}

function renderVisual(id: Experiment['id']): ReactNode {
  switch (id) {
    case 'pointer-field':
      return <PointerField />
    case 'orbit-study':
      return <OrbitStudy />
    case 'wave-study':
      return <WaveStudy />
    case 'future-concept':
      return <ConceptSketch />
  }
}

function ExperimentModule({
  experiment,
  className,
  children,
}: {
  experiment: Experiment
  className?: string
  children: ReactNode
}) {
  const tone = toneStyles[experiment.tone]

  return (
    <article className={cn('glass-panel flex flex-col rounded-[2rem] p-6 md:p-8', className)}>
      <div className="relative h-56 overflow-hidden rounded-2xl border border-white/10 bg-void/60 md:h-72">{children}</div>
      <p className={cn('mt-6 font-mono text-xs uppercase tracking-[0.2em]', tone.text)}>{experiment.status}</p>
      <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-soft">{experiment.title}</h3>
      <p className="mt-2 text-silver">{experiment.description}</p>
    </article>
  )
}

function PointerField() {
  const containerRef = useRef<HTMLDivElement>(null)
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([])
  const reduceMotion = useReducedMotion()

  function paintDots(clientX: number | null, clientY: number | null) {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()

    dotRefs.current.forEach((dot, index) => {
      if (!dot) return
      const column = index % GRID_COLUMNS
      const row = Math.floor(index / GRID_COLUMNS)
      const centerX = rect.left + ((column + 0.5) / GRID_COLUMNS) * rect.width
      const centerY = rect.top + ((row + 0.5) / GRID_ROWS) * rect.height
      const distance =
        clientX === null || clientY === null ? Number.POSITIVE_INFINITY : Math.hypot(clientX - centerX, clientY - centerY)
      const influence = Math.max(0, 1 - distance / INFLUENCE_RADIUS)

      dot.style.transform = `scale(${1 + influence * 2.6})`
      dot.style.opacity = String(0.2 + influence * 0.8)
      dot.style.backgroundColor = influence > 0.55 ? '#D7FF64' : '#55E6FF'
    })
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    paintDots(event.clientX, event.clientY)
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => paintDots(null, null)}
      className="grid size-full grid-cols-12 grid-rows-8 gap-3 p-4"
    >
      {Array.from({ length: DOT_COUNT }, (_, index) => (
        <span
          key={index}
          ref={(element) => {
            dotRefs.current[index] = element
          }}
          className="m-auto block size-1.5 rounded-full bg-cyan"
          style={{ opacity: 0.2 }}
        />
      ))}
    </div>
  )
}

function OrbitStudy() {
  return (
    <div aria-hidden="true" className="relative size-full">
      <div className="absolute left-1/2 top-1/2 size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet/50" />
      <div
        className="absolute left-1/2 top-1/2 size-[60%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-dashed border-cyan/40"
        style={{ animationDuration: '30s' }}
      />
      <div
        className="absolute left-1/2 top-1/2 size-[36%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-lime/40"
        style={{ animationDuration: '16s', animationDirection: 'reverse' }}
      >
        <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime" />
      </div>
      <div className="absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet shadow-[0_0_40px_10px_rgba(136,87,255,0.5)]" />
    </div>
  )
}

const waveColors = ['#8857FF', '#55E6FF', '#D7FF64']

function buildWavePath(index: number): string {
  const baseY = 14 + index * 5.2
  const points: string[] = []
  for (let x = 0; x <= 100; x += 2) {
    const y = baseY + Math.sin(x * 0.07 + index * 0.5) * 4.5
    points.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(2)}`)
  }
  return points.join(' ')
}

function WaveStudy() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full">
      {Array.from({ length: WAVE_COUNT }, (_, index) => (
        <path
          key={index}
          d={buildWavePath(index)}
          fill="none"
          stroke={waveColors[index % waveColors.length]}
          strokeOpacity={0.25 + (index / WAVE_COUNT) * 0.6}
          strokeWidth="0.4"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}

function ConceptSketch() {
  return (
    <div aria-hidden="true" className="absolute inset-6 rounded-2xl border border-dashed border-coral/50 p-4">
      <div className="h-3 w-1/3 rounded bg-coral/40" />
      <div className="mt-6 grid grid-cols-3 gap-3">
        <span className="h-16 rounded-xl border border-white/10" />
        <span className="h-16 rounded-xl border border-white/10" />
        <span className="h-16 rounded-xl border border-white/10" />
      </div>
      <div className="mt-4 h-20 rounded-xl border border-white/10 bg-void/40" />
    </div>
  )
}
