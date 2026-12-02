'use client'

import { motion, useReducedMotion } from 'motion/react'
import { type PointerEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import { SectionHeading } from '@/components/site/section-heading'
import { experiments, type Experiment, type Tone } from '@/lib/portfolio'
import { cn } from '@/lib/styles'

const TONE_ACCENT: Record<Tone, string> = {
  cyan: '#22d3ee',
  violet: '#c084fc',
  lime: '#a3e635',
  coral: '#f87171',
  silver: '#e2e8f0',
}

const EXPERIMENT_META: Record<
  Experiment['id'],
  { code: string; hint: string; tech: string[] }
> = {
  'pointer-field': {
    code: 'EXP-01',
    hint: 'Move cursor across field',
    tech: ['Spatial Grid', 'DOM Refs', 'Proximity Falloff'],
  },
  'orbit-study': {
    code: 'EXP-02',
    hint: 'Hover to energize rings',
    tech: ['CSS Transforms', 'Harmonic Ratios', 'Zero WebGL'],
  },
  'wave-study': {
    code: 'EXP-03',
    hint: 'Hover to modulate wave',
    tech: ['Sine Math', 'SVG Paths', '60fps Loop'],
  },
  'future-concept': {
    code: 'EXP-04',
    hint: 'Click node to pulse',
    tech: ['AI Wireframe', 'Streaming UI', 'Concept Sketch'],
  },
}

const moduleLayouts = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

export function Experiments() {
  return (
    <section
      id="lab"
      aria-labelledby="lab-title"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0b0b0c] px-6 py-24 lg:py-32"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Balanced Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="05"
            label="Experiments"
            id="lab-title"
            title={['IDEAS IN', 'EXPERIMENTAL MODE.']}
            accent={['EXPERIMENTAL']}
          />

          <div className="max-w-md lg:pb-1">
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Interactive micro-studies, physics sketches, and interface prototypes—built to test feel, math, and
              motion outside production constraints.
            </p>
            <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#a3e635]"
                style={{ boxShadow: '0 0 10px #a3e635' }}
              />
              <span>0{experiments.length} Active Studies</span>
              <span className="text-white/20">•</span>
              <span className="text-[#22d3ee]">Interactive Sandbox</span>
            </div>
          </div>
        </div>

        {/* 2-Row Asymmetric Lab Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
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
  const accent = TONE_ACCENT[experiment.tone]
  const meta = EXPERIMENT_META[experiment.id]

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ borderColor: 'rgba(255, 255, 255, 0.09)' }}
      className={cn(
        'group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border bg-white/[0.025] p-6 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 hover:border-white/20 md:p-8',
        className,
      )}
    >
      {/* Subtle corner glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
        style={{ backgroundColor: accent }}
      />

      {/* Interactive Canvas Frame */}
      <div className="relative h-60 overflow-hidden rounded-2xl border border-white/10 bg-[#09090d] md:h-72">
        {/* Top Specimen HUD Bar */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0b0c]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300 backdrop-blur-md">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full"
              style={{ backgroundColor: accent, boxShadow: `0 0 8px ${accent}` }}
            />
            {meta.code}
          </span>

          <span className="rounded-full border border-white/10 bg-[#0b0b0c]/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400 backdrop-blur-md">
            {meta.hint}
          </span>
        </div>

        {children}
      </div>

      {/* Info & Tags */}
      <div className="relative z-10 mt-6 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: accent }}>
              {experiment.status}
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
              {experiment.id}
            </span>
          </div>

          <h3 className="mt-2.5 text-2xl font-semibold tracking-[-0.025em] text-slate-100">{experiment.title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">{experiment.description}</p>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
          {meta.tech.map((item) => (
            <li
              key={item}
              style={{ borderColor: `${accent}33` }}
              className="rounded-full border bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-slate-300"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  )
}

/* -------------------------------------------------------------------------- */
/* EXP-01: Interactive Magnetic Pointer Field with Ambient Ripple             */
/* -------------------------------------------------------------------------- */
const GRID_COLUMNS = 14
const GRID_ROWS = 8
const DOT_COUNT = GRID_COLUMNS * GRID_ROWS
const INFLUENCE_RADIUS = 165

function PointerField() {
  const containerRef = useRef<HTMLDivElement>(null)
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([])
  const isHoveringRef = useRef(false)
  const [coords, setCoords] = useState<{ x: string; y: string } | null>(null)
  const reduceMotion = useReducedMotion()

  function paintDots(clientX: number | null, clientY: number | null, ambientTime?: number) {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()

    // Gentle drifting virtual focal point when idle
    const virtualX =
      ambientTime !== undefined
        ? rect.left + rect.width * (0.5 + 0.34 * Math.sin(ambientTime * 0.65))
        : null
    const virtualY =
      ambientTime !== undefined
        ? rect.top + rect.height * (0.5 + 0.3 * Math.cos(ambientTime * 0.9))
        : null

    const targetX = clientX ?? virtualX
    const targetY = clientY ?? virtualY

    dotRefs.current.forEach((dot, index) => {
      if (!dot) return
      const column = index % GRID_COLUMNS
      const row = Math.floor(index / GRID_COLUMNS)
      const centerX = rect.left + ((column + 0.5) / GRID_COLUMNS) * rect.width
      const centerY = rect.top + ((row + 0.5) / GRID_ROWS) * rect.height
      const distance =
        targetX === null || targetY === null ? Number.POSITIVE_INFINITY : Math.hypot(targetX - centerX, targetY - centerY)

      if (clientX !== null && clientY !== null) {
        const influence = Math.max(0, 1 - distance / INFLUENCE_RADIUS)
        dot.style.transform = `scale(${1 + influence * 2.5})`
        dot.style.opacity = String(0.22 + influence * 0.78)
        dot.style.backgroundColor = influence > 0.55 ? '#a3e635' : '#22d3ee'
        dot.style.boxShadow = influence > 0.35 ? `0 0 12px ${influence > 0.55 ? '#a3e635' : '#22d3ee'}` : 'none'
      } else if (ambientTime !== undefined) {
        // Subtle ambient drift + gentle asynchronous blinking across nodes
        const driftInfluence = Math.max(0, 1 - distance / (INFLUENCE_RADIUS * 0.85))
        const blink = Math.max(0, Math.sin(ambientTime * 2.1 + index * 1.37))
        const blinkPulse = Math.pow(blink, 6) * 0.55
        const total = Math.min(1, driftInfluence * 0.75 + blinkPulse)

        dot.style.transform = `scale(${1 + total * 1.45})`
        dot.style.opacity = String(0.2 + total * 0.75)
        dot.style.backgroundColor = total > 0.55 ? '#a3e635' : '#22d3ee'
        dot.style.boxShadow = total > 0.42 ? `0 0 10px ${total > 0.55 ? '#a3e635' : '#22d3ee'}` : 'none'
      }
    })
  }

  useEffect(() => {
    if (reduceMotion) return
    let rafId = 0
    let isVisible = true
    const startTime = performance.now()

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    if (containerRef.current) observer.observe(containerRef.current)

    const tick = (now: number) => {
      if (isVisible && !isHoveringRef.current) {
        paintDots(null, null, (now - startTime) / 1000)
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [reduceMotion])

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    isHoveringRef.current = true
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width).toFixed(2)
    const ny = ((event.clientY - rect.top) / rect.height).toFixed(2)
    setCoords({ x: nx, y: ny })
    paintDots(event.clientX, event.clientY)
  }

  function handlePointerLeave() {
    isHoveringRef.current = false
    setCoords(null)
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative grid size-full cursor-crosshair grid-cols-[repeat(14,minmax(0,1fr))] grid-rows-8 gap-2.5 px-5 pb-5 pt-12"
    >
      {Array.from({ length: DOT_COUNT }, (_, index) => (
        <span
          key={index}
          ref={(element) => {
            dotRefs.current[index] = element
          }}
          className="m-auto block size-1.5 rounded-full bg-[#22d3ee] transition-[transform,opacity,background-color] duration-150 ease-out"
          style={{ opacity: 0.22 }}
        />
      ))}

      {/* Live coordinate readout */}
      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/10 bg-[#0b0b0c]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#22d3ee]">
        {coords ? `X:${coords.x} Y:${coords.y}` : 'AMBIENT PULSE'}
      </span>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* EXP-02: Multi-Ring Harmonic Orbit Study                                    */
/* -------------------------------------------------------------------------- */
function OrbitStudy() {
  const [boosted, setBoosted] = useState(false)

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => setBoosted(true)}
      onMouseLeave={() => setBoosted(false)}
      className="relative size-full overflow-hidden"
    >
      {/* Subtle center aura */}
      <div
        className="absolute left-1/2 top-1/2 size-44 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-2xl transition-opacity duration-500"
        style={{ backgroundColor: '#c084fc', opacity: boosted ? 0.4 : 0.2 }}
      />

      {/* Outer Precision Ring */}
      <div
        className="absolute left-1/2 top-1/2 size-[82%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-[#c084fc]/40"
        style={{ animationDuration: boosted ? '18s' : '42s' }}
      >
        <span
          className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c084fc]"
          style={{ boxShadow: '0 0 12px #c084fc' }}
        />
      </div>

      {/* Middle Dashed Counter Ring */}
      <div
        className="absolute left-1/2 top-1/2 size-[60%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-dashed border-[#22d3ee]/45"
        style={{ animationDuration: boosted ? '12s' : '28s', animationDirection: 'reverse' }}
      >
        <span
          className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#22d3ee]"
          style={{ boxShadow: '0 0 12px #22d3ee' }}
        />
      </div>

      {/* Inner Orbital Ring */}
      <div
        className="absolute left-1/2 top-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-[#a3e635]/45"
        style={{ animationDuration: boosted ? '7s' : '15s' }}
      >
        <span
          className="absolute left-0 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a3e635]"
          style={{ boxShadow: '0 0 14px #a3e635' }}
        />
      </div>

      {/* Glowing Core */}
      <div
        className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c084fc] transition-transform duration-300"
        style={{
          transform: `translate(-50%, -50%) scale(${boosted ? 1.25 : 1})`,
          boxShadow: '0 0 32px 8px rgba(192, 132, 252, 0.55)',
        }}
      />

      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/10 bg-[#0b0b0c]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#c084fc]">
        {boosted ? '2.4x VELOCITY' : '1.0x ORBIT'}
      </span>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* EXP-03: Animated Generative Sine-Wave Study                                */
/* -------------------------------------------------------------------------- */
const WAVE_COUNT = 12
const waveColors = ['#c084fc', '#22d3ee', '#a3e635']

function buildWavePath(index: number, phase: number, ampScale: number): string {
  const baseY = 22 + index * 5.6
  const points: string[] = []
  for (let x = 0; x <= 100; x += 2) {
    const y = baseY + Math.sin(x * 0.075 + index * 0.48 + phase) * (4.2 * ampScale)
    points.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(2)}`)
  }
  return points.join(' ')
}

function WaveStudy() {
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRefs = useRef<(SVGPathElement | null)[]>([])
  const [modulated, setModulated] = useState(false)
  const modulatedRef = useRef(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    modulatedRef.current = modulated
  }, [modulated])

  useEffect(() => {
    if (reduceMotion) return
    let rafId = 0
    let isVisible = true
    let phase = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true
      },
      { threshold: 0.05 },
    )
    if (svgRef.current) observer.observe(svgRef.current)

    const tick = () => {
      if (isVisible) {
        phase += modulatedRef.current ? 0.06 : 0.025
        const amp = modulatedRef.current ? 1.45 : 1
        pathRefs.current.forEach((pathEl, index) => {
          if (pathEl) {
            pathEl.setAttribute('d', buildWavePath(index, phase, amp))
          }
        })
      }
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [reduceMotion])

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => setModulated(true)}
      onMouseLeave={() => setModulated(false)}
      className="relative size-full"
    >
      <svg ref={svgRef} viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full">
        {Array.from({ length: WAVE_COUNT }, (_, index) => (
          <path
            key={index}
            ref={(el) => {
              pathRefs.current[index] = el
            }}
            d={buildWavePath(index, 0, 1)}
            fill="none"
            stroke={waveColors[index % waveColors.length]}
            strokeOpacity={0.28 + (index / WAVE_COUNT) * 0.6}
            strokeWidth="0.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-white/10 bg-[#0b0b0c]/85 px-2.5 py-0.5 font-mono text-[10px] text-[#a3e635]">
        {modulated ? 'RESONANCE 60Hz' : 'HARMONIC 24Hz'}
      </span>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* EXP-04: Interactive AI Interface Wireframe Blueprint                       */
/* -------------------------------------------------------------------------- */
const CONCEPT_NODES = ['Context Parser', 'Intent Router', 'Streaming Output']

function ConceptSketch() {
  const [activeStage, setActiveStage] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % CONCEPT_NODES.length)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  return (
    <div
      onClick={() => setActiveStage((prev) => (prev + 1) % CONCEPT_NODES.length)}
      className="relative size-full cursor-pointer select-none p-5 pt-12 sm:p-6 sm:pt-12"
    >
      {/* Blueprint dashed container */}
      <div className="relative flex size-full flex-col justify-between rounded-xl border border-dashed border-[#f87171]/40 bg-[#0d0d12]/80 p-4">
        {/* Animated subtle scan line */}
        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-[#f87171]/60 to-transparent"
            animate={{ top: ['10%', '90%', '10%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        {/* Prompt Bar Wireframe */}
        <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[10px]">
          <span className="truncate text-slate-400">
            &gt; prompt: <span className="text-slate-200">&quot;Adaptive workspace layout&quot;</span>
          </span>
          <span className="shrink-0 rounded bg-[#f87171]/20 px-2 py-0.5 text-[9px] text-[#f87171]">
            STAGE 0{activeStage + 1}
          </span>
        </div>

        {/* 3 Pipeline Nodes */}
        <div className="my-auto grid grid-cols-3 gap-2.5 py-3">
          {CONCEPT_NODES.map((node, index) => {
            const isActive = index === activeStage
            return (
              <div
                key={node}
                style={{
                  borderColor: isActive ? '#f87171' : 'rgba(255, 255, 255, 0.1)',
                  boxShadow: isActive ? '0 0 20px -8px #f87171' : 'none',
                }}
                className="flex flex-col justify-between rounded-xl border bg-white/[0.02] p-2.5 transition-all duration-300"
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: isActive ? '#f87171' : 'rgba(255,255,255,0.2)' }}
                />
                <span className="mt-3 font-mono text-[10px] leading-tight text-slate-300">{node}</span>
              </div>
            )
          })}
        </div>

        {/* Wireframe Output Preview */}
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-2.5 font-mono text-[10px] text-slate-400">
          <span>Active Node: {CONCEPT_NODES[activeStage]}</span>
          <span className="text-[#f87171]">TAP TO CYCLE →</span>
        </div>
      </div>
    </div>
  )
}
