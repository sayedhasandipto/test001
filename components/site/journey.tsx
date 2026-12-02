'use client'

import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { type PointerEvent, useEffect, useRef, useState } from 'react'
import { SectionHeading } from '@/components/site/section-heading'
import { journeyEntries, type JourneyKind } from '@/lib/portfolio'

const AUTO_CYCLE_MS = 4500
const ORBIT_RADIUS = 38

function getOrbitPosition(index: number, total: number) {
  const angle = ((-90 + (360 / total) * index) * Math.PI) / 180
  return {
    x: Number((50 + ORBIT_RADIUS * Math.cos(angle)).toFixed(2)),
    y: Number((50 + ORBIT_RADIUS * Math.sin(angle)).toFixed(2)),
  }
}

function getPolygonPoints(cx: number, cy: number, r: number, sides: number, step = 1) {
  const points: string[] = []
  let idx = 0
  for (let i = 0; i < sides; i++) {
    const angle = ((-90 + (360 / sides) * idx) * Math.PI) / 180
    points.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`)
    idx = (idx + step) % sides
  }
  return points.join(' ')
}

// Precomputed precision geometric rings for the Chronosphere
const HEPTAGON_RING = getPolygonPoints(150, 150, 114, 7, 1)
const HEPTAGRAM_OUTER = getPolygonPoints(150, 150, 114, 7, 3)
const HEPTAGRAM_INNER = getPolygonPoints(150, 150, 92, 7, 2)
const DEGREE_TICKS = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * 5 * Math.PI) / 180
  const isMajor = i % 6 === 0
  const r1 = isMajor ? 132 : 137
  const r2 = 143
  return {
    x1: Number((150 + r1 * Math.cos(angle)).toFixed(1)),
    y1: Number((150 + r1 * Math.sin(angle)).toFixed(1)),
    x2: Number((150 + r2 * Math.cos(angle)).toFixed(1)),
    y2: Number((150 + r2 * Math.sin(angle)).toFixed(1)),
    isMajor,
  }
})

const SHORT_LABELS: Record<string, string> = {
  'Humanities Foundation': 'Humanities',
  'Beginning the Programming Journey': 'First Code',
  'Frontend Development': 'Frontend',
  'Full-Stack Engineering': 'Full-Stack',
  'Internship Experience': 'Internship',
  'AI Engineering Exploration': 'AI Eng.',
  'Future Direction': 'Future',
}

const STEP_COLORS = ['#e2e8f0', '#38bdf8', '#22d3ee', '#c084fc', '#a3e635', '#f87171', '#d7ff64']
const COMMIT_HASHES = ['a1c04f', '3e91b2', '7c24d8', '9b50e1', '4f88a3', 'd217c9', 'ff09e4']

// Competency shifts across the 7 epochs so the telemetry bars visibly evolve
const PHASE_METRICS: { ui: number; systems: number; ai: number; curveY: number[] }[] = [
  { ui: 28, systems: 18, ai: 12, curveY: [62, 58, 55, 50, 46, 44, 42] },
  { ui: 48, systems: 34, ai: 18, curveY: [64, 50, 45, 42, 38, 34, 30] },
  { ui: 88, systems: 52, ai: 28, curveY: [65, 54, 28, 25, 22, 20, 18] },
  { ui: 86, systems: 88, ai: 42, curveY: [65, 56, 36, 20, 18, 16, 14] },
  { ui: 92, systems: 90, ai: 54, curveY: [66, 56, 38, 24, 16, 14, 12] },
  { ui: 94, systems: 92, ai: 88, curveY: [66, 58, 42, 28, 20, 11, 9] },
  { ui: 98, systems: 96, ai: 96, curveY: [66, 56, 40, 26, 18, 12, 6] },
]

const kindMeta: Record<
  JourneyKind,
  {
    label: string
    status: string
    focusTags: string[]
  }
> = {
  learning: {
    label: 'Foundation',
    status: 'Origin',
    focusTags: ['Close Reading', 'Self-Taught', 'First Builds'],
  },
  frontend: {
    label: 'Frontend',
    status: 'Core Craft',
    focusTags: ['React', 'Responsive UI', 'Motion'],
  },
  fullstack: {
    label: 'Full-Stack',
    status: 'Systems',
    focusTags: ['APIs', 'Data Modeling', 'End-to-End'],
  },
  internship: {
    label: 'Internship',
    status: 'Production',
    focusTags: ['Team Workflow', 'Code Reviews', 'Shipping'],
  },
  ai: {
    label: 'AI Engineering',
    status: 'Frontier',
    focusTags: ['AI APIs', 'Streaming UX', 'Intelligent Apps'],
  },
  future: {
    label: 'Future Direction',
    status: 'Horizon',
    focusTags: ['Product Craft', 'Scalable Systems', 'Open Roles'],
  },
}

export function Journey() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isManualLock, setIsManualLock] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  // Pointer parallax for the Chronosphere
  const dialRef = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 90, damping: 20 })
  const springY = useSpring(rawY, { stiffness: 90, damping: 20 })
  const outerShiftX = useTransform(springX, [-1, 1], [-8, 8])
  const outerShiftY = useTransform(springY, [-1, 1], [-8, 8])
  const innerShiftX = useTransform(springX, [-1, 1], [10, -10])
  const innerShiftY = useTransform(springY, [-1, 1], [10, -10])

  const total = journeyEntries.length
  const activeEntry = journeyEntries[activeIndex] ?? journeyEntries[0]
  const activeMeta = kindMeta[activeEntry.kind]
  const activeColor = STEP_COLORS[activeIndex % STEP_COLORS.length]
  const activeHash = COMMIT_HASHES[activeIndex % COMMIT_HASHES.length]
  const activeMetrics = PHASE_METRICS[activeIndex % PHASE_METRICS.length]
  const activeNumber = String(activeIndex + 1).padStart(2, '0')
  const totalLabel = String(total).padStart(2, '0')
  const activePos = getOrbitPosition(activeIndex, total)

  useEffect(() => {
    if (isPaused || isManualLock || prefersReducedMotion || total <= 1) return

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, AUTO_CYCLE_MS)

    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused, isManualLock, prefersReducedMotion, total])

  function handleDialMove(event: PointerEvent<HTMLDivElement>) {
    const el = dialRef.current
    if (!el || prefersReducedMotion || event.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    rawX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function resetDialPointer() {
    rawX.set(0)
    rawY.set(0)
  }

  const orbitNodes = journeyEntries.map((entry, index) => ({
    entry,
    index,
    num: String(index + 1).padStart(2, '0'),
    shortLabel: SHORT_LABELS[entry.title] ?? entry.title,
    color: STEP_COLORS[index % STEP_COLORS.length],
    hash: COMMIT_HASHES[index % COMMIT_HASHES.length],
    position: getOrbitPosition(index, total),
  }))

  // Cumulative constellation polyline connecting Phase 01 -> Active Phase
  const constellationPath = orbitNodes
    .slice(0, activeIndex + 1)
    .map((n, i) => `${i === 0 ? 'M' : 'L'} ${n.position.x} ${n.position.y}`)
    .join(' ')

  const circumference = 2 * Math.PI * ORBIT_RADIUS
  const arcProgress = (activeIndex + 1) / total

  // Build smooth SVG sparkline path for the active phase velocity curve
  const waveX = [10, 55, 100, 145, 190, 235, 280]
  const wavePoints = waveX.map((x, idx) => ({ x, y: activeMetrics.curveY[idx] ?? 40 }))
  const wavePath = wavePoints
    .map((pt, i, arr) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`
      const prev = arr[i - 1]
      const cx = (prev.x + pt.x) / 2
      return `C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`
    })
    .join(' ')
  const waveAreaPath = `${wavePath} L 280 76 L 10 76 Z`

  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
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
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="04"
            label="Journey"
            id="journey-title"
            title={['THE EVOLUTION', 'OF A DEVELOPER.']}
            accent={['OF']}
          />

          <div className="max-w-md lg:pb-1">
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              A multi-phase chronosphere mapping the transition from Humanities inquiry to full-stack architecture and
              AI engineering.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full transition-colors duration-300"
                  style={{
                    backgroundColor: activeColor,
                    boxShadow: `0 0 10px ${activeColor}`,
                  }}
                />
                <span>
                  Phase {activeNumber} / {totalLabel}
                </span>
                <span className="text-white/20">•</span>
                <span style={{ color: activeColor }}>{activeMeta.label}</span>
              </div>

              <button
                type="button"
                onClick={() => setIsManualLock((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 transition hover:border-white/25 hover:text-slate-200"
              >
                {isManualLock ? <Play className="size-3" /> : <Pause className="size-3" />}
                <span>{isManualLock ? 'Paused' : 'Auto-Orbit'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main 2-Column Interactive Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-14 grid items-center gap-12 lg:grid-cols-12"
        >
          {/* Left Column: 3-Layer Counter-Rotating Chronosphere & Constellation */}
          <div
            ref={dialRef}
            onPointerMove={handleDialMove}
            onPointerLeave={resetDialPointer}
            className="relative mx-auto aspect-square w-full max-w-[35rem] select-none overflow-visible lg:col-span-6"
          >
            {/* Ambient Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-12 rounded-full opacity-20 blur-3xl transition-colors duration-500"
              style={{ background: `radial-gradient(circle, ${activeColor}44 0%, transparent 70%)` }}
            />

            {/* Rotating Conic Radar Sweep inside the Orbit */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-[1] size-[74%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full opacity-20"
            >
              <motion.div
                className="size-full rounded-full"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                style={{
                  background: `conic-gradient(from 0deg, ${activeColor}66 0deg, transparent 58deg, transparent 360deg)`,
                }}
              />
            </div>

            {/* Layer 1 & 2: Counter-Rotating Precision Astrolabe SVG (with parallax) */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { x: outerShiftX, y: outerShiftY }}
              className="pointer-events-none absolute left-1/2 top-1/2 z-[2] size-[66%] -translate-x-1/2 -translate-y-1/2"
            >
              <svg
                viewBox="0 0 300 300"
                className="size-full overflow-visible"
                style={{ filter: `drop-shadow(0 0 10px ${activeColor}66)` }}
              >
                {/* Outer Degree Telemetry Ring (Clockwise 60s) */}
                <motion.g
                  style={{ transformOrigin: '150px 150px' }}
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                >
                  <circle cx="150" cy="150" r="143" fill="none" stroke={activeColor} strokeWidth="0.6" strokeOpacity="0.35" />
                  {DEGREE_TICKS.map((tick, i) => (
                    <line
                      key={i}
                      x1={tick.x1}
                      y1={tick.y1}
                      x2={tick.x2}
                      y2={tick.y2}
                      stroke={activeColor}
                      strokeWidth={tick.isMajor ? '1.1' : '0.6'}
                      strokeOpacity={tick.isMajor ? '0.65' : '0.3'}
                    />
                  ))}
                </motion.g>

                {/* Middle Sacred Heptagram Lattice (Counter-Clockwise 38s) */}
                <motion.g
                  style={{ transformOrigin: '150px 150px' }}
                  animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                  transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
                  stroke={activeColor}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="150" cy="150" r="114" strokeWidth="0.8" strokeDasharray="4 6" strokeOpacity="0.45" />
                  <polygon points={HEPTAGON_RING} strokeWidth="0.75" strokeOpacity="0.35" />
                  <polygon points={HEPTAGRAM_OUTER} strokeWidth="1" strokeOpacity="0.7" />
                  <polygon points={HEPTAGRAM_INNER} strokeWidth="0.85" strokeOpacity="0.45" />
                </motion.g>

                {/* Inner Gyroscope Reticle (Clockwise 22s) */}
                <motion.g
                  style={{ transformOrigin: '150px 150px' }}
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                  stroke={activeColor}
                  fill="none"
                >
                  <ellipse cx="150" cy="150" rx="74" ry="52" strokeWidth="0.75" strokeOpacity="0.4" />
                  <ellipse
                    cx="150"
                    cy="150"
                    rx="74"
                    ry="52"
                    transform="rotate(60 150 150)"
                    strokeWidth="0.75"
                    strokeOpacity="0.3"
                  />
                  <ellipse
                    cx="150"
                    cy="150"
                    rx="74"
                    ry="52"
                    transform="rotate(120 150 150)"
                    strokeWidth="0.75"
                    strokeOpacity="0.3"
                  />
                </motion.g>
              </svg>
            </motion.div>

            {/* Layer 3: Orbit Track, Constellation Path & Flowing Core Beam */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="pointer-events-none absolute inset-0 z-[5] size-full overflow-visible"
            >
              {/* Base Orbit Circle */}
              <circle
                cx={50}
                cy={50}
                r={ORBIT_RADIUS}
                fill="none"
                stroke="rgba(255, 255, 255, 0.1)"
                strokeWidth="0.35"
                strokeDasharray="1.4 1.8"
              />

              {/* Cumulative Constellation Path tracing 01 -> Active */}
              {activeIndex > 0 && (
                <motion.path
                  key={`constellation-${activeIndex}`}
                  d={constellationPath}
                  fill="none"
                  stroke={activeColor}
                  strokeWidth="0.55"
                  strokeOpacity="0.45"
                  strokeDasharray="1.6 1.6"
                  initial={{ pathLength: 0.6, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 0.5 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  style={{ filter: `drop-shadow(0 0 6px ${activeColor})` }}
                />
              )}

              {/* Progressive Orbit Arc from Phase 01 to Active */}
              <motion.circle
                cx={50}
                cy={50}
                r={ORBIT_RADIUS}
                fill="none"
                stroke={activeColor}
                strokeWidth="0.7"
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: circumference * (1 - arcProgress), stroke: activeColor }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ filter: `drop-shadow(0 0 6px ${activeColor})` }}
              />

              {/* Subtle Spokes to all 7 Nodes */}
              {orbitNodes.map((node) => (
                <line
                  key={`spoke-${node.num}`}
                  x1={50}
                  y1={50}
                  x2={node.position.x}
                  y2={node.position.y}
                  stroke="rgba(255, 255, 255, 0.06)"
                  strokeWidth="0.3"
                />
              ))}

              {/* Flowing Light Beam from Center Reactor to Active Node */}
              <motion.line
                key={`beam-base-${activeNumber}`}
                x1={50}
                y1={50}
                x2={activePos.x}
                y2={activePos.y}
                stroke={activeColor}
                strokeWidth="1.2"
                strokeOpacity="0.35"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.35 }}
                transition={{ duration: 0.25 }}
                style={{ filter: `drop-shadow(0 0 6px ${activeColor})` }}
              />
              <motion.line
                key={`beam-flow-${activeNumber}`}
                x1={50}
                y1={50}
                x2={activePos.x}
                y2={activePos.y}
                stroke={activeColor}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="5 12"
                initial={{ strokeDashoffset: 0 }}
                animate={prefersReducedMotion ? undefined : { strokeDashoffset: -17 }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                style={{ filter: `drop-shadow(0 0 8px ${activeColor})` }}
              />
              <motion.circle
                key={`beam-orb-${activeNumber}`}
                r="1.4"
                fill={activeColor}
                initial={{ cx: 50, cy: 50, opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? { cx: activePos.x, cy: activePos.y, opacity: 0.9 }
                    : { cx: [50, activePos.x], cy: [50, activePos.y], opacity: [0, 1, 1, 0] }
                }
                transition={{ duration: 1.35, repeat: Infinity, ease: 'easeInOut' }}
                style={{ filter: `drop-shadow(0 0 6px ${activeColor})` }}
              />
            </svg>

            {/* Center Chronosphere Core Reactor (counter-parallax) */}
            <motion.div
              aria-hidden="true"
              style={
                prefersReducedMotion
                  ? {
                      borderColor: `${activeColor}55`,
                      boxShadow: `0 0 38px -10px ${activeColor}88`,
                    }
                  : {
                      x: innerShiftX,
                      y: innerShiftY,
                      borderColor: `${activeColor}55`,
                      boxShadow: `0 0 38px -10px ${activeColor}88`,
                    }
              }
              className="absolute left-1/2 top-1/2 z-10 flex size-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border bg-[#0b0b0c]/95 backdrop-blur-md transition-[border-color,box-shadow] duration-300 sm:size-28"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-500">
                EPOCH {activeNumber}
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={`core-period-${activeEntry.title}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  style={{ color: activeColor }}
                  className="mt-0.5 font-display text-2xl italic leading-none sm:text-3xl"
                >
                  {activeEntry.period}
                </motion.span>
              </AnimatePresence>
              <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-slate-500">
                #{activeHash}
              </span>
            </motion.div>

            {/* 7 Orbital Milestone Pills */}
            {orbitNodes.map((node) => {
              const isActive = node.index === activeIndex
              const isVisited = node.index < activeIndex
              return (
                <motion.button
                  key={node.entry.title}
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => setActiveIndex(node.index)}
                  onMouseEnter={() => setActiveIndex(node.index)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    left: `${node.position.x}%`,
                    top: `${node.position.y}%`,
                    borderColor: isActive
                      ? node.color
                      : isVisited
                        ? `${node.color}44`
                        : 'rgba(255, 255, 255, 0.14)',
                    color: isActive ? node.color : isVisited ? '#cbd5e1' : '#94a3b8',
                    boxShadow: isActive ? `0 0 28px ${node.color}88` : '0 0 0px transparent',
                  }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border bg-[#121216]/90 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] backdrop-blur-md transition-[color,border-color,box-shadow] duration-300 hover:border-white/30 sm:px-4 sm:py-2 sm:text-[11px]"
                >
                  <span className="mr-1.5 opacity-60">{node.num}</span>
                  <span>{node.shortLabel}</span>
                </motion.button>
              )
            })}
          </div>

          {/* Right Column: Temporal Telemetry Console */}
          <div
            aria-live="polite"
            style={{
              borderColor: `${activeColor}33`,
            }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border bg-white/[0.03] p-7 backdrop-blur-xl transition-[border-color] duration-300 sm:p-9 lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full opacity-20 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: activeColor }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`journey-console-${activeEntry.title}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                {/* Module A: Telemetry Header & Narrative */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full"
                      style={{
                        backgroundColor: activeColor,
                        boxShadow: `0 0 12px ${activeColor}`,
                      }}
                    />
                    <p
                      className="font-mono text-xs font-medium uppercase tracking-[0.2em]"
                      style={{ color: activeColor }}
                    >
                      {activeNumber} · {activeMeta.label}
                    </p>
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                    Commit // {activeHash}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span
                    className="font-display text-5xl italic leading-none sm:text-6xl"
                    style={{ color: activeColor }}
                  >
                    {activeEntry.period}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                    Status: {activeMeta.status}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.025em] text-slate-100 sm:text-3xl">
                  {activeEntry.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{activeEntry.description}</p>

                {/* Module B: Live Growth Oscilloscope + Competency Matrix */}
                <div className="mt-6 grid gap-4 rounded-2xl border border-white/10 bg-[#0b0b0e]/70 p-4 sm:grid-cols-12">
                  {/* Animated Velocity Sparkline */}
                  <div className="flex flex-col justify-between sm:col-span-6">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      <span>Velocity Trajectory</span>
                      <span style={{ color: activeColor }}>+{Math.round((activeIndex + 1) * 14.2)}%</span>
                    </div>

                    <svg viewBox="0 0 290 80" className="mt-2 h-20 w-full overflow-visible">
                      <defs>
                        <linearGradient id={`wave-grad-${activeIndex}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={activeColor} stopOpacity="0.35" />
                          <stop offset="100%" stopColor={activeColor} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={waveAreaPath} fill={`url(#wave-grad-${activeIndex})`} />
                      <motion.path
                        d={wavePath}
                        fill="none"
                        stroke={activeColor}
                        strokeWidth="2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.7, ease: 'easeOut' }}
                        style={{ filter: `drop-shadow(0 0 6px ${activeColor})` }}
                      />
                      {wavePoints.map((pt, idx) => (
                        <circle
                          key={idx}
                          cx={pt.x}
                          cy={pt.y}
                          r={idx === activeIndex ? 4 : 2.2}
                          fill={idx <= activeIndex ? activeColor : '#334155'}
                          stroke="#0b0b0e"
                          strokeWidth="1.2"
                        />
                      ))}
                    </svg>
                  </div>

                  {/* Evolving Competency Bars */}
                  <div className="flex flex-col justify-between gap-2.5 border-t border-white/10 pt-3 sm:col-span-6 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
                      Capability Profile
                    </p>
                    {[
                      { name: 'Interface & UX', value: activeMetrics.ui },
                      { name: 'Systems & APIs', value: activeMetrics.systems },
                      { name: 'AI Engineering', value: activeMetrics.ai },
                    ].map((bar) => (
                      <div key={bar.name} className="space-y-1">
                        <div className="flex justify-between font-mono text-[10px] text-slate-400">
                          <span>{bar.name}</span>
                          <span style={{ color: activeColor }}>{bar.value}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: activeColor }}
                            initial={{ width: 0 }}
                            animate={{ width: `${bar.value}%` }}
                            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Module C: Focus Tags & Git Snippet */}
                <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <ul className="flex flex-wrap gap-2">
                    {activeMeta.focusTags.map((tag, idx) => (
                      <motion.li
                        key={tag}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: idx * 0.04 }}
                        style={{ borderColor: `${activeColor}44` }}
                        className="rounded-full border bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-200"
                      >
                        {tag}
                      </motion.li>
                    ))}
                  </ul>

                  <div className="glass-panel shrink-0 rounded-xl px-3.5 py-2 font-mono text-[10px] text-slate-400">
                    <span style={{ color: activeColor }}>git</span> checkout{' '}
                    <span className="text-slate-200">epoch-{activeNumber}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Module D: Bottom Scrubber & Prev/Next */}
            <div className="relative z-10 mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-1 gap-1.5">
                {orbitNodes.map((node) => {
                  const isActive = node.index === activeIndex
                  return (
                    <button
                      key={`bar-${node.entry.title}`}
                      type="button"
                      aria-label={`Jump to ${node.entry.title}`}
                      onClick={() => setActiveIndex(node.index)}
                      className="flex flex-1 flex-col gap-1.5 text-left"
                    >
                      <span
                        className="font-mono text-[10px] transition-colors"
                        style={{ color: isActive ? node.color : '#64748b' }}
                      >
                        {node.num}
                      </span>
                      <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                        {isActive && (
                          <motion.span
                            key={`journey-progress-${node.entry.title}-${isPaused || isManualLock ? 'paused' : 'run'}`}
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{ backgroundColor: node.color }}
                            initial={{ width: isPaused || isManualLock || prefersReducedMotion ? '100%' : '0%' }}
                            animate={{ width: '100%' }}
                            transition={
                              isPaused || isManualLock || prefersReducedMotion
                                ? { duration: 0.2 }
                                : { duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }
                            }
                          />
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev - 1 + total) % total)}
                  aria-label="Previous milestone"
                  className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition hover:border-white/35 hover:text-white"
                >
                  <ArrowLeft className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % total)}
                  aria-label="Next milestone"
                  className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition hover:border-white/35 hover:text-white"
                >
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 7-Column Chronological Commit Matrix Strip */}
        <div className="mt-12 grid gap-2.5 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
          {orbitNodes.map((node) => {
            const isActive = node.index === activeIndex
            return (
              <button
                key={`matrix-${node.entry.title}`}
                type="button"
                onClick={() => setActiveIndex(node.index)}
                onMouseEnter={() => {
                  setIsPaused(true)
                  setActiveIndex(node.index)
                }}
                onMouseLeave={() => setIsPaused(false)}
                style={{
                  borderColor: isActive ? `${node.color}66` : 'rgba(255, 255, 255, 0.08)',
                  boxShadow: isActive ? `0 0 24px -12px ${node.color}` : 'none',
                }}
                className="flex flex-col justify-between rounded-2xl border bg-white/[0.02] p-3.5 text-left backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 hover:bg-white/[0.04]"
              >
                <div className="flex w-full items-center justify-between font-mono text-[10px]">
                  <span style={{ color: isActive ? node.color : '#64748b' }}>{node.num}</span>
                  <span className="text-slate-500">#{node.hash}</span>
                </div>
                <p className="mt-2 truncate text-xs font-semibold text-slate-200">{node.shortLabel}</p>
                <p className="mt-1 truncate font-mono text-[10px] text-slate-500">{node.entry.period}</p>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
