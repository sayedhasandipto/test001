'use client'

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import Image from 'next/image'
import { type PointerEvent, useRef } from 'react'
import type { Project } from '@/lib/portfolio'

export const PROJECT_ACCENTS = ['#22d3ee', '#c084fc', '#a3e635', '#f87171', '#e2e8f0'] as const

type ProjectStageProps = {
  project: Project
  number: number
  accent: string
  onOpenModal?: () => void
}

export function ProjectStageVisual({ project, number, accent, onOpenModal }: ProjectStageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 90, damping: 20 })
  const pointerY = useSpring(rawY, { stiffness: 90, damping: 20 })
  const reduceMotion = useReducedMotion()

  const frameX = useTransform(pointerX, [-1, 1], [-10, 10])
  const frameY = useTransform(pointerY, [-1, 1], [-8, 8])
  const orbX = useTransform(pointerX, [-1, 1], [18, -18])
  const orbY = useTransform(pointerY, [-1, 1], [14, -14])
  const hudX = useTransform(pointerX, [-1, 1], [-22, 22])
  const hudY = useTransform(pointerY, [-1, 1], [-16, 16])

  const numberLabel = String(number).padStart(2, '0')

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el || reduceMotion || event.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    rawX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function resetPointer() {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative mx-auto aspect-[5/4] w-full max-w-[38rem] select-none sm:aspect-[16/12]"
    >
      {/* Ambient Color Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10%] rounded-full opacity-25 blur-[95px] transition-colors duration-700"
        style={{ backgroundColor: accent }}
      />

      {/* Slowly Rotating Orbital Dashed Ring (matching Hero & Stack DNA) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[96%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-dashed border-white/15 sm:size-[104%]"
        style={{ animationDuration: '46s' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-500"
        style={{ borderColor: `${accent}22` }}
      />

      {/* Main Parallax Viewport Frame */}
      <motion.div
        style={reduceMotion ? undefined : { x: frameX, y: frameY }}
        className="absolute inset-x-[7%] inset-y-[11%] z-10"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`frame-${project.title}`}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={onOpenModal}
            role={onOpenModal ? 'button' : undefined}
            tabIndex={onOpenModal ? 0 : undefined}
            onKeyDown={(e) => {
              if (onOpenModal && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault()
                onOpenModal()
              }
            }}
            aria-label={onOpenModal ? `Open ${project.title} blueprint` : undefined}
            style={{
              borderColor: `${accent}44`,
              boxShadow: `0 25px 80px -25px ${accent}33`,
            }}
            className="group relative size-full cursor-pointer overflow-hidden rounded-[2rem_0.75rem_2rem_0.75rem] border bg-[#0e0e14]/95 backdrop-blur-xl transition-[border-color,box-shadow] duration-300"
          >
            <ProjectVisual project={project} numberLabel={numberLabel} accent={accent} />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Subtle Giant Serif Index behind the top-left orbital corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-2 z-0 font-display text-[6.5rem] italic leading-none opacity-15 transition-colors duration-500 sm:text-[8rem]"
        style={{ color: accent }}
      >
        {numberLabel}
      </span>

      {/* Compact Iridescent Orbital Node (tucked cleanly outside the UI cards) */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: orbX, y: orbY }}
        className="pointer-events-none absolute bottom-2 left-2 z-20 size-14 sm:bottom-3 sm:left-3 sm:size-16"
      >
        <div
          className="absolute inset-0 rounded-full opacity-45 blur-lg transition-colors duration-500"
          style={{ backgroundColor: accent }}
        />
        <div
          className="relative size-full rounded-full border border-white/20"
          style={{
            background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,0.9) 0 6%, rgba(255,255,255,0.2) 18%, transparent 40%), conic-gradient(from 140deg, #0b0b0c, ${accent}77, #14172b, #e2e8f022, ${accent}55, #0b0b0c)`,
            boxShadow: `inset -8px -10px 18px rgba(0,0,0,0.75), 0 12px 28px -8px ${accent}66`,
          }}
        >
          <div
            className="absolute inset-[22%] animate-orbit rounded-full border border-white/20"
            style={{ borderTopColor: accent, animationDuration: '14s' }}
          />
        </div>
      </motion.div>

      {/* Floating Glass HUD 1: Top-Right Status */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: hudX, y: hudY }}
        className="glass-panel pointer-events-none absolute right-2 top-1 z-20 rounded-2xl px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:right-3 sm:top-2 sm:text-[11px]"
      >
        <p>
          Build. {numberLabel} / {project.size}
        </p>
        <p className="mt-0.5 font-medium" style={{ color: accent }}>
          Sys / Deployed
        </p>
      </motion.div>

      {/* Floating Glass HUD 2: Mid-Left Category Tag */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: hudX, y: hudY }}
        className="glass-panel pointer-events-none absolute left-0 top-[44%] z-20 hidden rounded-2xl px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300 sm:block"
      >
        <p>{project.kicker}</p>
      </motion.div>

      {/* Floating Glass HUD 3: Bottom-Right Compact Code Card (never clipped) */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: hudX, y: hudY }}
        className="glass-panel pointer-events-none absolute bottom-1 right-2 z-20 hidden rounded-2xl px-4 py-2.5 font-mono text-[10px] leading-relaxed text-slate-400 sm:block sm:right-3"
      >
        <p>
          <span style={{ color: accent }}>const</span> build = {'{'}
        </p>
        <p className="pl-3">
          id: <span className="text-slate-200">&quot;{numberLabel}&quot;</span>, stack:{' '}
          <span className="text-slate-200">&quot;{project.stack[0] ?? 'React'}&quot;</span>
        </p>
        <p>{'};'}</p>
      </motion.div>
    </div>
  )
}

export function ProjectVisual({
  project,
  numberLabel,
  accent,
}: {
  project: Project
  numberLabel: string
  accent: string
}) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.title} preview`}
        fill
        sizes="(min-width: 1024px) 50vw, 95vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
    )
  }

  // Tailored abstract system schematics per project index so each slide feels distinct
  const variant = (Number(numberLabel) - 1) % 5

  return (
    <div className="relative size-full overflow-hidden bg-[#0b0b10] p-6 sm:p-8">
      {/* Fine grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Top Window Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/10" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
          nexus://{project.title.toLowerCase().replace(/\s+/g, '-')}
        </span>
        <span className="font-mono text-[10px]" style={{ color: accent }}>
          LIVE
        </span>
      </div>

      {/* Distinct Visual Layout per Project Variant */}
      <div className="relative z-10 mt-5 grid h-[calc(100%-3.5rem)] grid-cols-12 gap-3.5">
        {variant === 0 && (
          <>
            <div className="col-span-8 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4">
              <div>
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider"
                  style={{ backgroundColor: `${accent}22`, color: accent }}
                >
                  Architecture
                </span>
                <div className="mt-4 h-3 w-3/4 rounded bg-white/20" />
                <div className="mt-2 h-2.5 w-1/2 rounded bg-white/10" />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-4">
                {[82, 64, 94].map((w, i) => (
                  <div key={i} className="rounded-xl border border-white/10 bg-[#0b0b0c]/60 p-2.5">
                    <div className="h-1.5 w-8 rounded bg-white/15" />
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full" style={{ width: `${w}%`, backgroundColor: accent }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4">
              <div className="size-10 rounded-xl border border-white/15" style={{ backgroundColor: `${accent}20` }} />
              <div className="space-y-2">
                {project.stack.slice(0, 3).map((tech) => (
                  <div
                    key={tech}
                    className="truncate rounded-lg border border-white/10 bg-[#0b0b0c]/70 px-2.5 py-1.5 font-mono text-[10px] text-slate-300"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {variant === 1 && (
          <>
            <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">API Pipeline</span>
              <div className="my-auto space-y-2.5">
                {['GET /api/v1/core', 'POST /api/sync', '200 OK · 18ms'].map((line, i) => (
                  <div
                    key={line}
                    className="rounded-lg border border-white/10 bg-[#0b0b0c]/80 px-2.5 py-2 font-mono text-[10px]"
                    style={{ color: i === 2 ? accent : '#cbd5e1' }}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">Throughput</span>
                <span className="font-mono text-[10px]" style={{ color: accent }}>
                  99.9%
                </span>
              </div>
              <div className="mt-4 flex h-24 items-end gap-2">
                {[38, 65, 52, 84, 70, 95, 76].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-md transition-all duration-500"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i === 5 ? accent : 'rgba(255,255,255,0.12)',
                    }}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {variant === 2 && (
          <div className="col-span-12 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: accent }}>
                Inference Stream
              </span>
              <span className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[9px] text-slate-400">
                STREAMING UI
              </span>
            </div>
            <div className="my-auto space-y-3 rounded-xl border border-white/10 bg-[#0b0b0c]/75 p-4 font-mono text-[11px]">
              <p className="text-slate-400">&gt; prompt: &quot;Synthesize interface context...&quot;</p>
              <p style={{ color: accent }}>&gt; tokens: streaming 42 tok/s</p>
              <div className="h-2 w-4/5 rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full" style={{ backgroundColor: accent }} />
              </div>
            </div>
            <div className="flex gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {variant === 3 && (
          <div className="col-span-12 grid grid-cols-2 gap-3.5">
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">Motion Rig</span>
              <div className="mx-auto my-auto grid size-24 place-items-center rounded-full border border-dashed border-white/20">
                <div
                  className="size-12 rounded-2xl border"
                  style={{ borderColor: accent, backgroundColor: `${accent}20` }}
                />
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4 font-mono text-[10px] text-slate-300">
              <span className="text-[9px] uppercase tracking-widest text-slate-400">Telemetry</span>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>FPS</span>
                  <span style={{ color: accent }}>60</span>
                </div>
                <div className="flex justify-between">
                  <span>Spring</span>
                  <span>90 / 20</span>
                </div>
                <div className="flex justify-between">
                  <span>Layer</span>
                  <span>GPU</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {variant === 4 && (
          <div className="col-span-12 flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-5">
            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">Generative Vector Study</span>
            <svg viewBox="0 0 320 90" className="my-auto w-full" fill="none">
              <path
                d="M0 45 Q 40 10, 80 45 T 160 45 T 240 45 T 320 45"
                stroke={accent}
                strokeWidth="2"
                strokeOpacity="0.85"
              />
              <path
                d="M0 45 Q 40 80, 80 45 T 160 45 T 240 45 T 320 45"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            </svg>
            <div className="flex justify-between font-mono text-[10px] text-slate-400">
              <span>SVG · Canvas · TS</span>
              <span style={{ color: accent }}>Interactive</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
