'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { type PointerEvent, useRef } from 'react'
import { PortraitFrame } from '@/components/site/portrait-frame'

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 75, damping: 20 })
  const pointerY = useSpring(rawY, { stiffness: 75, damping: 20 })
  const reduceMotion = useReducedMotion()

  const rotateY = useTransform(pointerX, [-1, 1], [-5, 5])
  const rotateX = useTransform(pointerY, [-1, 1], [5, -5])
  const portraitX = useTransform(pointerX, [-1, 1], [-8, 8])
  const portraitY = useTransform(pointerY, [-1, 1], [-6, 6])
  const frameX = useTransform(pointerX, [-1, 1], [10, -10])
  const frameY = useTransform(pointerY, [-1, 1], [8, -8])
  const hudX = useTransform(pointerX, [-1, 1], [-14, 14])
  const hudY = useTransform(pointerY, [-1, 1], [-10, 10])

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const element = ref.current
    if (!element || reduceMotion || event.pointerType !== 'mouse') return
    const rect = element.getBoundingClientRect()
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
      style={{ perspective: 1200 }}
      className="relative mx-auto aspect-[4/4.6] w-full max-w-[26rem] select-none sm:max-w-[29.5rem] lg:max-w-[31rem]"
    >
      {/* Multi-tone Ambient Sculptural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8%] rounded-[3rem] opacity-40 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, rgba(34,211,238,0.28), transparent 55%), radial-gradient(circle at 75% 75%, rgba(192,132,252,0.34), transparent 60%)',
        }}
      />

      {/* Architectural Rounded-Rectangle Blueprint Frame + Traveling Perimeter Light Beam */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: frameX, y: frameY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <svg viewBox="0 0 400 460" className="size-full overflow-visible">
          <defs>
            <linearGradient id="hero-beam-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
              <stop offset="45%" stopColor="#22d3ee" stopOpacity="1" />
              <stop offset="75%" stopColor="#c084fc" stopOpacity="1" />
              <stop offset="100%" stopColor="#a3e635" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Outer subtle offset blueprint outline */}
          <rect
            x="22"
            y="14"
            width="356"
            height="432"
            rx="44"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Flowing light beam tracing the exact rounded-rectangle silhouette */}
          <motion.rect
            x="22"
            y="14"
            width="356"
            height="432"
            rx="44"
            fill="none"
            stroke="url(#hero-beam-grad)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="190 1320"
            animate={reduceMotion ? undefined : { strokeDashoffset: [0, -1510] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
            style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.65))' }}
          />

          {/* Precision Corner Viewfinder Crosshairs */}
          <g stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeLinecap="round">
            <line x1="10" y1="22" x2="10" y2="34" />
            <line x1="4" y1="28" x2="16" y2="28" />

            <line x1="390" y1="426" x2="390" y2="438" />
            <line x1="384" y1="432" x2="396" y2="432" />
          </g>
        </svg>
      </motion.div>

      {/* 3D-Tilting Portrait Sculpture Frame */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : {
                x: portraitX,
                y: portraitY,
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative z-10 size-full px-[10%] py-[6.5%]"
      >
        <div className="relative size-full overflow-hidden rounded-[2.5rem] border border-white/15 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]">
          <PortraitFrame priority className="size-full rounded-none border-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-white/15"
          />
        </div>
      </motion.div>

      {/* Clean Top-Right Corner Architectural Tag */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: hudX, y: hudY }}
        className="glass-panel pointer-events-none absolute -right-2 top-[7%] z-20 rounded-2xl border border-white/15 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-300 shadow-xl"
      >
        <p className="text-slate-400">Fig. 01 / Portrait</p>
        <p className="mt-0.5 text-[#a3e635]">Sys / Online</p>
      </motion.div>

      {/* Clean Bottom-Right Code Signature HUD */}
      <motion.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { x: hudX, y: hudY }}
        className="glass-panel pointer-events-none absolute -bottom-3 -right-2 z-20 hidden rounded-2xl border border-white/15 px-4 py-3 font-mono text-[10px] leading-relaxed text-slate-400 shadow-2xl sm:block"
      >
        <p>
          <span className="text-[#22d3ee]">const</span> engineer = {'{'}
        </p>
        <p className="pl-3">
          role: <span className="text-slate-200">&quot;creative engineer&quot;</span>,
        </p>
        <p className="pl-3">
          focus: [<span className="text-[#c084fc]">&quot;frontend&quot;</span>,{' '}
          <span className="text-[#a3e635]">&quot;ai&quot;</span>],
        </p>
        <p>{'};'}</p>
      </motion.div>
    </div>
  )
}
