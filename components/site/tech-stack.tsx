'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { type ReactNode, useEffect, useState } from 'react'
import { SectionHeading } from '@/components/site/section-heading'

export type TechCategoryId = 'frontend' | 'backend' | 'database' | 'ai' | 'tools'

export interface TechCategoryNode {
  id: TechCategoryId
  label: string
  color: string
  glow: string
  summary: string
  tags: string[]
  position: { x: number; y: number }
  renderGeometry: (color: string) => ReactNode
}

const PENTAGON_RADIUS = 36

function getPentagonPosition(index: number, total = 5) {
  const angle = ((-90 + (360 / total) * index) * Math.PI) / 180
  return {
    x: Number((50 + PENTAGON_RADIUS * Math.cos(angle)).toFixed(2)),
    y: Number((50 + PENTAGON_RADIUS * Math.sin(angle)).toFixed(2)),
  }
}

export const TECH_STACK_DATA: TechCategoryNode[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    color: '#22d3ee',
    glow: '0 0 30px #22d3ee',
    summary: 'Interfaces that are fast, accessible, and considered down to the spacing.',
    tags: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
    position: getPentagonPosition(0),
    renderGeometry: (color) => (
      <g stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="120" cy="120" r="110" strokeWidth="0.9" strokeDasharray="4 6" strokeOpacity="0.65" />
        <circle cx="120" cy="120" r="96" strokeWidth="1" strokeOpacity="0.5" />
        <circle cx="120" cy="120" r="82" strokeWidth="0.75" strokeDasharray="2 4" strokeOpacity="0.45" />
        {/* Interlocking Octagram Star */}
        <rect x="52" y="52" width="136" height="136" strokeWidth="1.2" strokeOpacity="0.85" />
        <rect
          x="52"
          y="52"
          width="136"
          height="136"
          transform="rotate(45 120 120)"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
        <polygon points="120,26 172,120 120,214 68,120" strokeWidth="0.9" strokeOpacity="0.55" />
        <polygon points="26,120 120,68 214,120 120,172" strokeWidth="0.9" strokeOpacity="0.55" />
        <circle cx="120" cy="120" r="46" strokeWidth="1" strokeOpacity="0.7" />
        <line x1="120" y1="10" x2="120" y2="230" strokeWidth="0.7" strokeOpacity="0.3" />
        <line x1="10" y1="120" x2="230" y2="120" strokeWidth="0.7" strokeOpacity="0.3" />
        <line x1="42" y1="42" x2="198" y2="198" strokeWidth="0.7" strokeOpacity="0.25" />
        <line x1="198" y1="42" x2="42" y2="198" strokeWidth="0.7" strokeOpacity="0.25" />
      </g>
    ),
  },
  {
    id: 'backend',
    label: 'Backend',
    color: '#c084fc',
    glow: '0 0 30px #c084fc',
    summary: 'APIs and server logic that keep data moving predictably.',
    tags: ['Node.js', 'Express.js'],
    position: getPentagonPosition(1),
    renderGeometry: (color) => (
      <g stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="120" cy="120" r="110" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx="120" cy="120" r="92" strokeWidth="0.9" strokeDasharray="3 5" strokeOpacity="0.65" />
        {/* Metatron Hexagram & Nested Triad */}
        <polygon points="120,22 205,169 35,169" strokeWidth="1.2" strokeOpacity="0.85" />
        <polygon points="120,218 205,71 35,71" strokeWidth="1.2" strokeOpacity="0.85" />
        <polygon points="120,56 175,88 175,152 120,184 65,152 65,88" strokeWidth="1" strokeOpacity="0.75" />
        <polygon points="120,76 158,142 82,142" strokeWidth="0.9" strokeOpacity="0.55" />
        <polygon points="120,164 158,98 82,98" strokeWidth="0.9" strokeOpacity="0.55" />
        <circle cx="120" cy="22" r="7" strokeWidth="1" strokeOpacity="0.85" />
        <circle cx="205" cy="71" r="7" strokeWidth="1" strokeOpacity="0.85" />
        <circle cx="205" cy="169" r="7" strokeWidth="1" strokeOpacity="0.85" />
        <circle cx="120" cy="218" r="7" strokeWidth="1" strokeOpacity="0.85" />
        <circle cx="35" cy="169" r="7" strokeWidth="1" strokeOpacity="0.85" />
        <circle cx="35" cy="71" r="7" strokeWidth="1" strokeOpacity="0.85" />
        <circle cx="120" cy="120" r="44" strokeWidth="0.9" strokeOpacity="0.6" />
      </g>
    ),
  },
  {
    id: 'database',
    label: 'Database',
    color: '#a3e635',
    glow: '0 0 30px #a3e635',
    summary: 'Document and realtime stores for flexible application data.',
    tags: ['MongoDB', 'Firebase'],
    position: getPentagonPosition(2),
    renderGeometry: (color) => (
      <g stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="120" cy="120" r="110" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx="120" cy="120" r="88" strokeWidth="0.85" strokeDasharray="5 5" strokeOpacity="0.55" />
        {/* Seed of Life Interlocking Circles & Pentagram */}
        <circle cx="120" cy="120" r="44" strokeWidth="1.15" strokeOpacity="0.8" />
        <circle cx="120" cy="76" r="44" strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="158.1" cy="98" r="44" strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="158.1" cy="142" r="44" strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="120" cy="164" r="44" strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="81.9" cy="142" r="44" strokeWidth="1" strokeOpacity="0.6" />
        <circle cx="81.9" cy="98" r="44" strokeWidth="1" strokeOpacity="0.6" />
        <polygon points="120,24 211,90 176,198 64,198 29,90" strokeWidth="1.1" strokeOpacity="0.7" />
        <polygon points="120,24 176,198 29,90 211,90 64,198" strokeWidth="0.95" strokeOpacity="0.5" />
      </g>
    ),
  },
  {
    id: 'ai',
    label: 'AI Engineering',
    color: '#f87171',
    glow: '0 0 30px #f87171',
    summary: 'Product features built on top of AI APIs and intelligent interfaces.',
    tags: ['AI APIs', 'AI-powered application development'],
    position: getPentagonPosition(3),
    renderGeometry: (color) => (
      <g stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="120" cy="120" r="110" strokeWidth="1" strokeDasharray="6 4" strokeOpacity="0.65" />
        <circle cx="120" cy="120" r="88" strokeWidth="1" strokeOpacity="0.5" />
        {/* 12-Fold Dodecagram Star Mandala */}
        <rect x="48" y="48" width="144" height="144" strokeWidth="1.1" strokeOpacity="0.78" />
        <rect
          x="48"
          y="48"
          width="144"
          height="144"
          transform="rotate(30 120 120)"
          strokeWidth="1.1"
          strokeOpacity="0.78"
        />
        <rect
          x="48"
          y="48"
          width="144"
          height="144"
          transform="rotate(60 120 120)"
          strokeWidth="1.1"
          strokeOpacity="0.78"
        />
        <circle cx="120" cy="120" r="54" strokeWidth="1" strokeOpacity="0.75" />
        <circle cx="120" cy="120" r="38" strokeWidth="0.9" strokeDasharray="3 3" strokeOpacity="0.65" />
        <line x1="120" y1="12" x2="120" y2="228" strokeWidth="0.7" strokeOpacity="0.3" />
        <line x1="12" y1="120" x2="228" y2="120" strokeWidth="0.7" strokeOpacity="0.3" />
        <line x1="44" y1="44" x2="196" y2="196" strokeWidth="0.7" strokeOpacity="0.3" />
        <line x1="196" y1="44" x2="44" y2="196" strokeWidth="0.7" strokeOpacity="0.3" />
      </g>
    ),
  },
  {
    id: 'tools',
    label: 'Tools',
    color: '#e2e8f0',
    glow: '0 0 30px #e2e8f0',
    summary: 'The everyday workflow for shipping and collaborating.',
    tags: ['Git', 'GitHub', 'VS Code'],
    position: getPentagonPosition(4),
    renderGeometry: (color) => (
      <g stroke={color} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="120" cy="120" r="110" strokeWidth="1" strokeDasharray="2 6" strokeOpacity="0.7" />
        <circle cx="120" cy="120" r="94" strokeWidth="1" strokeOpacity="0.55" />
        <circle cx="120" cy="120" r="72" strokeWidth="0.9" strokeDasharray="8 6" strokeOpacity="0.65" />
        {/* Sacred Astrolabe & Compass Mandala */}
        <polygon
          points="120,18 142,98 222,120 142,142 120,222 98,142 18,120 98,98"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
        <polygon
          points="120,38 182,120 120,202 58,120"
          strokeWidth="0.95"
          strokeOpacity="0.6"
        />
        <polygon points="52,52 188,52 188,188 52,188" strokeWidth="0.9" strokeOpacity="0.5" />
        <circle cx="120" cy="120" r="46" strokeWidth="1.1" strokeOpacity="0.8" />
      </g>
    ),
  },
]

const pentagonSegments = TECH_STACK_DATA.map((node, index) => ({
  from: node,
  to: TECH_STACK_DATA[(index + 1) % TECH_STACK_DATA.length],
}))

const AUTO_CYCLE_MS = 3500

export function TechStack() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % TECH_STACK_DATA.length)
    }, AUTO_CYCLE_MS)

    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused, prefersReducedMotion])

  const activeNode = TECH_STACK_DATA[activeIndex] ?? TECH_STACK_DATA[0]

  return (
    <section id="stack" aria-labelledby="stack-title" className="relative bg-[#0b0b0c] px-6 py-32 lg:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="02"
          label="Ecosystem"
          id="stack-title"
          title={['THE TOOLS', 'I THINK WITH.']}
          accent={['THINK']}
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12">
          {/* Left Side: Interactive Pentagon */}
          <div className="relative mx-auto aspect-square w-full max-w-[34rem] overflow-visible lg:col-span-7">
            {/* Soft ambient glow inside the pentagon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-14 rounded-full opacity-20 blur-3xl transition-colors duration-500"
              style={{
                background: `radial-gradient(circle, ${activeNode.color}40 0%, transparent 70%)`,
              }}
            />

            {/* Pentagon Inner Sacred Geometry (Centered around CORE) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-[2] size-[62%] -translate-x-1/2 -translate-y-1/2"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`sacred-geometry-${activeNode.id}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 0.85, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.84 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="size-full"
                >
                  <motion.svg
                    viewBox="0 0 240 240"
                    className="size-full overflow-visible"
                    animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                    style={{ filter: `drop-shadow(0 0 12px ${activeNode.color})` }}
                  >
                    {activeNode.renderGeometry(activeNode.color)}
                  </motion.svg>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pentagon Perimeter & Radial Connecting Lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-[5] size-full overflow-visible"
            >
              {pentagonSegments.map(({ from, to }) => (
                <line
                  key={`${from.id}-${to.id}`}
                  x1={from.position.x}
                  y1={from.position.y}
                  x2={to.position.x}
                  y2={to.position.y}
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="0.35"
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {TECH_STACK_DATA.map((node) => {
                const isActive = node.id === activeNode.id
                return (
                  <g key={`radial-${node.id}`}>
                    <line
                      x1={50}
                      y1={50}
                      x2={node.position.x}
                      y2={node.position.y}
                      stroke="rgba(255, 255, 255, 0.1)"
                      strokeWidth="0.4"
                      vectorEffect="non-scaling-stroke"
                    />

                    {/* Flowing light effect along the CORE -> Active Node line */}
                    {isActive && (
                      <>
                        <motion.line
                          x1={50}
                          y1={50}
                          x2={node.position.x}
                          y2={node.position.y}
                          stroke={node.color}
                          strokeWidth="1.2"
                          strokeOpacity="0.35"
                          vectorEffect="non-scaling-stroke"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 0.35 }}
                          transition={{ duration: 0.25 }}
                          style={{ filter: `drop-shadow(0 0 6px ${node.color})` }}
                        />
                        <motion.line
                          key={`flow-${node.id}`}
                          x1={50}
                          y1={50}
                          x2={node.position.x}
                          y2={node.position.y}
                          stroke={node.color}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeDasharray="6 14"
                          vectorEffect="non-scaling-stroke"
                          initial={{ strokeDashoffset: 0 }}
                          animate={prefersReducedMotion ? undefined : { strokeDashoffset: -20 }}
                          transition={{ duration: 1.15, repeat: Infinity, ease: 'linear' }}
                          style={{ filter: `drop-shadow(0 0 8px ${node.color})` }}
                        />
                        <motion.circle
                          key={`pulse-${node.id}`}
                          r="1.35"
                          fill={node.color}
                          initial={{ cx: 50, cy: 50, opacity: 0 }}
                          animate={
                            prefersReducedMotion
                              ? { cx: node.position.x, cy: node.position.y, opacity: 0.9 }
                              : {
                                  cx: [50, node.position.x],
                                  cy: [50, node.position.y],
                                  opacity: [0, 1, 1, 0],
                                }
                          }
                          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                          style={{ filter: `drop-shadow(0 0 6px ${node.color})` }}
                        />
                      </>
                    )}
                  </g>
                )
              })}
            </svg>

            {/* Central CORE Circle */}
            <div
              aria-hidden="true"
              style={{
                borderColor: `${activeNode.color}44`,
                boxShadow: `0 0 28px -10px ${activeNode.color}66`,
              }}
              className="absolute left-1/2 top-1/2 z-10 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border bg-[#0b0b0c]/95 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-slate-300 backdrop-blur-md transition-[border-color,box-shadow] duration-300 sm:size-24 sm:text-[11px]"
            >
              <span>CORE</span>
            </div>

            {/* 5 Simple Pill-Shaped Pentagon Nodes */}
            {TECH_STACK_DATA.map((node, index) => {
              const isActive = node.id === activeNode.id

              return (
                <motion.button
                  key={node.id}
                  type="button"
                  aria-pressed={isActive}
                  onMouseEnter={() => {
                    setIsPaused(true)
                    setActiveIndex(index)
                  }}
                  onMouseLeave={() => setIsPaused(false)}
                  onFocus={() => {
                    setIsPaused(true)
                    setActiveIndex(index)
                  }}
                  onBlur={() => setIsPaused(false)}
                  onClick={() => setActiveIndex(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  style={{
                    left: `${node.position.x}%`,
                    top: `${node.position.y}%`,
                    borderColor: isActive ? node.color : 'rgba(255, 255, 255, 0.14)',
                    color: isActive ? node.color : '#94a3b8',
                    boxShadow: isActive ? node.glow : '0 0 0px rgba(0, 0, 0, 0)',
                  }}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border bg-[#121216]/90 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] backdrop-blur-md transition-[color,border-color,box-shadow] duration-300 hover:border-white/30 sm:px-5 sm:py-2.5 sm:text-xs"
                >
                  {node.label}
                </motion.button>
              )
            })}
          </div>

          {/* Right Side: Glassmorphism Info Card */}
          <div
            aria-live="polite"
            style={{
              borderColor: `${activeNode.color}33`,
            }}
            className="relative overflow-hidden rounded-[2rem] border bg-white/[0.03] p-8 backdrop-blur-xl transition-[border-color] duration-300 lg:col-span-5 lg:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full opacity-20 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: activeNode.color }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full"
                    style={{
                      backgroundColor: activeNode.color,
                      boxShadow: `0 0 12px ${activeNode.color}`,
                    }}
                  />
                  <p
                    className="font-mono text-xs font-medium uppercase tracking-[0.2em]"
                    style={{ color: activeNode.color }}
                  >
                    {activeNode.label}
                  </p>
                </div>

                <h3 className="mt-5 text-2xl font-semibold leading-snug tracking-[-0.02em] text-slate-100">
                  {activeNode.summary}
                </h3>

                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {activeNode.tags.map((tag, index) => (
                    <motion.li
                      key={tag}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: index * 0.04 }}
                      style={{
                        borderColor: `${activeNode.color}44`,
                      }}
                      className="rounded-full border bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-200 backdrop-blur-sm"
                    >
                      {tag}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
