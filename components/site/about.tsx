'use client'

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { type PointerEvent, useRef, useState } from 'react'
import { PortraitFrame } from '@/components/site/portrait-frame'
import { SectionHeading } from '@/components/site/section-heading'
import { about } from '@/lib/portfolio'

type PipelineStage = {
  id: string
  index: string
  label: string
  color: string
  summary: string
  subNodes: [
    { name: string; detail: string },
    { name: string; detail: string },
    { name: string; detail: string },
  ]
  metricLabel: string
  metricValue: string
  entropyPath: string
  clarityPath: string
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'deconstruct',
    index: '01',
    label: 'Deconstruct',
    color: '#c084fc',
    summary: 'Break ambiguous, high-complexity problems into deterministic first-principles components.',
    subNodes: [
      { name: 'Constraints', detail: 'Boundary & scale limits' },
      { name: 'Edge Cases', detail: 'Failure paths mapped' },
      { name: 'Data Flow', detail: 'Source-to-UI trace' },
    ],
    metricLabel: 'Problem Mapping',
    metricValue: '100% Scoped',
    entropyPath: 'M 8 44 L 28 18 L 48 48 L 72 14 L 96 46 L 122 16 L 148 42 L 176 18 L 204 40 L 232 22',
    clarityPath: 'M 8 44 C 48 44, 72 36, 120 30 C 168 24, 196 20, 232 18',
  },
  {
    id: 'architect',
    index: '02',
    label: 'Architect',
    color: '#22d3ee',
    summary: 'Design modular, strictly typed state graphs, clean API contracts, and zero-bottleneck UI.',
    subNodes: [
      { name: 'Type Contracts', detail: 'Strict schema safety' },
      { name: 'State Graph', detail: 'Predictable transitions' },
      { name: 'API Schema', detail: 'Clean client boundary' },
    ],
    metricLabel: 'System Coupling',
    metricValue: 'Minimal / Clean',
    entropyPath: 'M 8 40 L 32 14 L 56 46 L 80 18 L 106 44 L 132 12 L 158 40 L 184 20 L 210 38 L 232 24',
    clarityPath: 'M 8 42 C 52 38, 86 28, 124 22 C 164 16, 196 14, 232 12',
  },
  {
    id: 'optimize',
    index: '03',
    label: 'Optimize',
    color: '#f87171',
    summary: 'Eliminate render overhead, tighten latency loops, and stress-test reliability under load.',
    subNodes: [
      { name: '60fps Render', detail: 'GPU-composited motion' },
      { name: 'Zero Leak', detail: 'Clean lifecycle cleanup' },
      { name: 'Latency Trim', detail: 'Fast critical path' },
    ],
    metricLabel: 'Execution Overhead',
    metricValue: 'Sub-16ms',
    entropyPath: 'M 8 46 L 30 18 L 54 44 L 78 20 L 104 42 L 130 16 L 156 38 L 182 22 L 208 34 L 232 26',
    clarityPath: 'M 8 46 C 48 38, 84 22, 128 16 C 168 12, 200 10, 232 9',
  },
  {
    id: 'ship',
    index: '04',
    label: 'Ship',
    color: '#a3e635',
    summary: 'Deliver resilient, production-grade software with high-velocity iteration and precision craft.',
    subNodes: [
      { name: 'CI Verified', detail: 'Typecheck & build pass' },
      { name: 'Accessible', detail: 'Keyboard & ARIA ready' },
      { name: 'Production', detail: 'Shipped with polish' },
    ],
    metricLabel: 'Delivery Cadence',
    metricValue: 'High Velocity',
    entropyPath: 'M 8 42 L 34 20 L 58 46 L 82 18 L 108 40 L 134 18 L 160 36 L 186 20 L 212 32 L 232 22',
    clarityPath: 'M 8 42 C 44 32, 82 18, 126 12 C 168 8, 200 7, 232 7',
  },
]

// 15x4 deep-work productivity matrix intensities (1..3) — compact height for laptop screens
const VELOCITY_MATRIX = [
  1, 2, 3, 2, 3, 3, 2, 3, 3, 2, 3, 3, 2, 3, 3,
  2, 3, 2, 3, 3, 2, 3, 3, 2, 3, 3, 3, 2, 3, 2,
  1, 3, 3, 3, 2, 3, 3, 2, 3, 3, 2, 3, 3, 2, 3,
  2, 2, 3, 3, 3, 3, 2, 3, 3, 3, 3, 2, 3, 3, 3,
]

const INTEREST_COLORS = ['#22d3ee', '#c084fc', '#a3e635', '#f87171', '#e2e8f0'] as const

export function About() {
  const [scrollStageIdx, setScrollStageIdx] = useState(0)
  const [hoverStageIdx, setHoverStageIdx] = useState<number | null>(null)
  const prefersReducedMotion = useReducedMotion()

  // Sticky scroll progress across the About track
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextIdx = Math.min(PIPELINE_STAGES.length - 1, Math.max(0, Math.floor(latest * PIPELINE_STAGES.length)))
    setScrollStageIdx(nextIdx)
  })

  // Pointer parallax for Portrait Sculpture
  const sculptureRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 85, damping: 20 })
  const springY = useSpring(rawY, { stiffness: 85, damping: 20 })

  const portraitX = useTransform(springX, [-1, 1], [-10, 10])
  const portraitY = useTransform(springY, [-1, 1], [-8, 8])
  const haloX = useTransform(springX, [-1, 1], [14, -14])
  const haloY = useTransform(springY, [-1, 1], [12, -12])
  const quoteX = useTransform(springX, [-1, 1], [-18, 18])
  const quoteY = useTransform(springY, [-1, 1], [-12, 12])

  const activeStageIdx = hoverStageIdx ?? scrollStageIdx
  const activeStage = PIPELINE_STAGES[activeStageIdx] ?? PIPELINE_STAGES[0]

  function handleSculptureMove(event: PointerEvent<HTMLDivElement>) {
    const el = sculptureRef.current
    if (!el || prefersReducedMotion || event.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    rawX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function resetSculpture() {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-title"
      className="relative overflow-x-clip border-t border-white/[0.06] bg-[#0b0b0c] px-6 py-16 lg:min-h-[210vh] lg:py-20"
    >
      {/* Subtle architectural grid backdrop */}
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

      {/* Ambient reactive glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 size-[34rem] rounded-full opacity-15 blur-[140px] transition-colors duration-700"
        style={{ backgroundColor: activeStage.color }}
      />

      {/* Sticky Viewport Stage sized to fit comfortably on laptop & desktop screens */}
      <div className="relative mx-auto max-w-7xl lg:sticky lg:top-20">
        {/* Compact Header Row */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            index="01"
            label="About"
            id="about-title"
            title={about.title}
            accent={['BEYOND']}
          />

          <div className="flex flex-col gap-2 lg:items-end lg:pb-1">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: activeStage.color,
                  boxShadow: `0 0 10px ${activeStage.color}`,
                }}
              />
              <span>Execution Protocol</span>
              <span className="text-white/20">•</span>
              <span style={{ color: activeStage.color }}>
                {activeStage.index} / {activeStage.label}
              </span>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Scroll or Hover Nodes to Step Through Pipeline
            </p>
          </div>
        </div>

        {/* Main 2-Column Stage */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Compact Precision Portrait Architecture */}
          <div
            ref={sculptureRef}
            onPointerMove={handleSculptureMove}
            onPointerLeave={resetSculpture}
            className="relative mx-auto w-full max-w-[22.5rem] select-none xl:max-w-[24.5rem] lg:col-span-5"
          >
            {/* Rotating Engineering Reticle Halo */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: haloX, y: haloY }}
              className="pointer-events-none absolute -inset-6 z-0 flex items-center justify-center sm:-inset-8"
            >
              <motion.svg
                viewBox="0 0 360 360"
                className="size-full overflow-visible opacity-60"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
                style={{ filter: `drop-shadow(0 0 12px ${activeStage.color}55)` }}
              >
                <g stroke={activeStage.color} fill="none" strokeLinecap="round">
                  <circle cx="180" cy="180" r="168" strokeWidth="0.7" strokeDasharray="3 7" strokeOpacity="0.45" />
                  <circle cx="180" cy="180" r="138" strokeWidth="0.8" strokeOpacity="0.28" />
                  <rect x="64" y="64" width="232" height="232" strokeWidth="0.75" strokeOpacity="0.25" />
                  <rect
                    x="64"
                    y="64"
                    width="232"
                    height="232"
                    transform="rotate(45 180 180)"
                    strokeWidth="0.75"
                    strokeOpacity="0.25"
                  />
                  <line x1="12" y1="180" x2="348" y2="180" strokeWidth="0.6" strokeOpacity="0.22" />
                  <line x1="180" y1="12" x2="180" y2="348" strokeWidth="0.6" strokeOpacity="0.22" />
                </g>
              </motion.svg>
            </motion.div>

            {/* Portrait Container */}
            <div className="relative ml-auto aspect-[4/4.6] w-[86%]">
              <div
                aria-hidden="true"
                style={{ borderColor: `${activeStage.color}55` }}
                className="absolute -left-4 -top-4 size-full rounded-[2.2rem] border transition-colors duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 size-full rounded-[2.2rem] border border-dashed border-white/15"
              />

              <motion.div
                style={prefersReducedMotion ? undefined : { x: portraitX, y: portraitY }}
                className="relative z-10 size-full"
              >
                <PortraitFrame className="size-full rounded-[2.2rem] shadow-2xl" />

                {!prefersReducedMotion && (
                  <motion.div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 z-20 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{ top: ['8%', '92%', '8%'] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </motion.div>

              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { x: quoteX, y: quoteY }}
                className="glass-panel pointer-events-none absolute -right-3 top-4 z-20 rounded-2xl px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-slate-300"
              >
                <p>Architect // 01</p>
                <p style={{ color: activeStage.color }}>Deep Work: Active</p>
              </motion.div>
            </div>

            {/* Overlapping Manifesto Card */}
            <motion.figure
              style={
                prefersReducedMotion
                  ? { borderColor: `${activeStage.color}44` }
                  : { x: quoteX, y: quoteY, borderColor: `${activeStage.color}44` }
              }
              className="glass-panel relative z-20 -mt-14 max-w-[17rem] rounded-[1.5rem] border p-4 shadow-2xl transition-[border-color] duration-500 lg:-ml-6 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
                  Core Ethos // 01
                </span>
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{
                    backgroundColor: activeStage.color,
                    boxShadow: `0 0 10px ${activeStage.color}`,
                  }}
                />
              </div>
              <blockquote className="mt-2 font-display text-xl italic leading-tight text-slate-100 sm:text-2xl">
                {about.philosophy.opening}{' '}
                <span style={{ color: activeStage.color }} className="transition-colors duration-300">
                  {about.philosophy.closing}
                </span>
              </blockquote>
            </motion.figure>
          </div>

          {/* Right Column: Compact Complex Engineering & Productivity Command Console */}
          <div
            style={{ borderColor: `${activeStage.color}33` }}
            className="relative flex flex-col gap-3.5 overflow-hidden rounded-[2rem] border bg-white/[0.025] p-4 backdrop-blur-xl transition-[border-color] duration-500 sm:p-5 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-15 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: activeStage.color }}
            />

            {/* LAYER 1: Live 4-Stage Systems Execution Circuit */}
            <div className="relative z-10 rounded-2xl border border-white/[0.08] bg-[#0b0b10]/90 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  Cognitive Pipeline // Complex Problem → Simple Execution
                </span>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.16em]"
                  style={{ color: activeStage.color }}
                >
                  {activeStage.metricLabel}: {activeStage.metricValue}
                </span>
              </div>

              {/* Clean 4-Node SVG Bus */}
              <div className="mt-2.5 overflow-x-auto">
                <svg viewBox="0 0 540 58" className="min-w-[420px] w-full overflow-visible">
                  {[0, 1, 2].map((idx) => {
                    const x1 = 104 + idx * 134
                    const x2 = 148 + idx * 134
                    const isPassed = idx < activeStageIdx
                    const isCurrentFlow = idx === activeStageIdx
                    const segColor = PIPELINE_STAGES[idx].color
                    return (
                      <g key={`bus-${idx}`}>
                        <line
                          x1={x1}
                          y1={29}
                          x2={x2}
                          y2={29}
                          stroke={isPassed ? segColor : 'rgba(255,255,255,0.12)'}
                          strokeWidth="1.5"
                        />
                        {isCurrentFlow && !prefersReducedMotion && (
                          <motion.line
                            x1={x1}
                            y1={29}
                            x2={x2}
                            y2={29}
                            stroke={activeStage.color}
                            strokeWidth="2.2"
                            strokeDasharray="6 10"
                            initial={{ strokeDashoffset: 0 }}
                            animate={{ strokeDashoffset: -16 }}
                            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
                            style={{ filter: `drop-shadow(0 0 6px ${activeStage.color})` }}
                          />
                        )}
                      </g>
                    )
                  })}

                  {PIPELINE_STAGES.map((stage, idx) => {
                    const cx = 59 + idx * 134
                    const isActive = idx === activeStageIdx
                    const isCompleted = idx < activeStageIdx

                    return (
                      <g
                        key={stage.id}
                        onMouseEnter={() => setHoverStageIdx(idx)}
                        onMouseLeave={() => setHoverStageIdx(null)}
                        onClick={() => {
                          setHoverStageIdx(idx)
                          setScrollStageIdx(idx)
                        }}
                        className="cursor-pointer"
                      >
                        <rect
                          x={cx - 45}
                          y={8}
                          width={90}
                          height={42}
                          rx={12}
                          fill={isActive ? '#14141e' : '#0d0d13'}
                          stroke={isActive ? stage.color : isCompleted ? `${stage.color}66` : 'rgba(255,255,255,0.14)'}
                          strokeWidth={isActive ? '1.6' : '1'}
                          style={{
                            filter: isActive ? `drop-shadow(0 0 12px ${stage.color}88)` : 'none',
                          }}
                        />
                        <text
                          x={cx}
                          y={23}
                          textAnchor="middle"
                          fill={isActive ? stage.color : '#64748b'}
                          fontSize="7.5"
                          fontFamily="monospace"
                        >
                          {stage.index}
                        </text>
                        <text
                          x={cx}
                          y={39}
                          textAnchor="middle"
                          fill={isActive ? '#f8fafc' : '#94a3b8'}
                          fontSize="10"
                          fontFamily="sans-serif"
                          fontWeight="600"
                        >
                          {stage.label}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              {/* Active Stage Detail & Sub-Node Bus */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2.5 border-t border-white/[0.07] pt-2.5"
                >
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">{activeStage.summary}</p>

                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {activeStage.subNodes.map((node) => (
                      <div
                        key={node.name}
                        style={{ borderColor: `${activeStage.color}38` }}
                        className="rounded-xl border bg-white/[0.025] px-2.5 py-1.5"
                      >
                        <p
                          className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
                          style={{ color: activeStage.color }}
                        >
                          {node.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-400">{node.detail}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* LAYER 2: Split Diagnostics */}
            <div className="relative z-10 grid gap-3.5 sm:grid-cols-12">
              {/* Left Pod: Complexity -> Clarity Dual-Trace SVG */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0b10]/90 p-3.5 sm:col-span-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-slate-400">Complexity → Clarity</span>
                  <span style={{ color: activeStage.color }}>Resolved</span>
                </div>

                <svg viewBox="0 0 240 58" className="my-1.5 h-14 w-full overflow-visible">
                  {[14, 29, 44].map((y) => (
                    <line key={y} x1="8" y1={y} x2="232" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="0.7" />
                  ))}
                  <motion.path
                    d={activeStage.entropyPath}
                    fill="none"
                    stroke="rgba(248, 113, 113, 0.35)"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    animate={{ d: activeStage.entropyPath }}
                    transition={{ duration: 0.45 }}
                  />
                  <motion.path
                    d={activeStage.clarityPath}
                    fill="none"
                    stroke={activeStage.color}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    animate={{ d: activeStage.clarityPath, stroke: activeStage.color }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{ filter: `drop-shadow(0 0 6px ${activeStage.color})` }}
                  />
                </svg>

                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
                  <span className="text-[#f87171]/70">--- Raw Entropy</span>
                  <span style={{ color: activeStage.color }}>── Engineered Signal</span>
                </div>
              </div>

              {/* Right Pod: 60-Cell Productivity & Shipping Matrix (15x4) */}
              <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0b10]/90 p-3.5 sm:col-span-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-slate-400">Deep-Work Cadence</span>
                  <span className="text-[#a3e635]">High Output</span>
                </div>

                <div aria-hidden="true" className="my-2 grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1">
                  {VELOCITY_MATRIX.map((level, idx) => {
                    const isPulse = (idx + activeStageIdx * 5) % 9 === 0
                    const bg =
                      level === 3
                        ? activeStage.color
                        : level === 2
                          ? `${activeStage.color}77`
                          : 'rgba(255,255,255,0.1)'
                    return (
                      <span
                        key={idx}
                        className="aspect-square rounded-[2px] transition-all duration-500"
                        style={{
                          backgroundColor: bg,
                          opacity: level === 1 ? 0.45 : isPulse ? 1 : 0.78,
                          boxShadow: isPulse ? `0 0 6px ${activeStage.color}` : 'none',
                        }}
                      />
                    )
                  })}
                </div>

                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
                  <span>Consistent Execution</span>
                  <span className="text-slate-300">Zero Fluff</span>
                </div>
              </div>
            </div>

            {/* LAYER 3: Disciplines & Focus Matrix */}
            <div className="relative z-10 flex flex-col gap-2.5 rounded-2xl border border-white/[0.08] bg-[#0b0b10]/90 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Core Engineering Focus
                </p>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">
                  Hard Problems · Clean Execution
                </span>
              </div>

              <ul aria-label="Interests" className="flex flex-wrap gap-1.5">
                {about.interests.map((interest, idx) => {
                  const tagColor = INTEREST_COLORS[idx % INTEREST_COLORS.length]
                  return (
                    <li
                      key={interest}
                      style={{ borderColor: `${tagColor}44` }}
                      className="rounded-full border bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-200"
                    >
                      <span
                        aria-hidden="true"
                        className="mr-1.5 inline-block size-1.5 rounded-full"
                        style={{ backgroundColor: tagColor }}
                      />
                      {interest}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
