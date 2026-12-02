'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { useRef, type PointerEvent } from 'react'
import { ChromeOrb } from '@/components/site/chrome-orb'
import { PortraitFrame } from '@/components/site/portrait-frame'

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 90, damping: 20 })
  const pointerY = useSpring(rawY, { stiffness: 90, damping: 20 })
  const reduceMotion = useReducedMotion()

  const portraitX = useTransform(pointerX, [-1, 1], [-12, 12])
  const portraitY = useTransform(pointerY, [-1, 1], [-10, 10])
  const orbX = useTransform(pointerX, [-1, 1], [22, -22])
  const orbY = useTransform(pointerY, [-1, 1], [18, -18])
  const noteX = useTransform(pointerX, [-1, 1], [-28, 28])
  const noteY = useTransform(pointerY, [-1, 1], [-20, 20])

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
      className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none"
    >
      <div aria-hidden="true" className="absolute inset-[8%] rounded-[3rem] bg-violet/30 blur-[100px]" />

      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 size-[110%] -translate-x-1/2 -translate-y-1/2 animate-orbit rounded-full border border-dashed border-soft/15"
        style={{ animationDuration: '44s' }}
      />

      <motion.div style={{ x: portraitX, y: portraitY }} className="absolute inset-x-[10%] inset-y-[6%]">
        <PortraitFrame priority className="size-full" />
      </motion.div>

      <motion.div aria-hidden="true" style={{ x: orbX, y: orbY }} className="absolute -bottom-4 -left-2 size-36 sm:size-48">
        <ChromeOrb />
      </motion.div>

      <Annotation style={{ x: noteX, y: noteY }} className="absolute right-0 top-[8%]">
        <p>Fig. 01 / Portrait</p>
        <p className="text-lime">Sys / Online</p>
      </Annotation>

      <Annotation style={{ x: noteX, y: noteY }} className="absolute left-0 top-[46%] hidden sm:block">
        <p>X 0.48 / Y 0.72</p>
      </Annotation>

      <div
        aria-hidden="true"
        className="glass-panel absolute right-[-4%] top-[70%] hidden rounded-2xl p-4 font-mono text-[11px] leading-relaxed text-silver sm:block"
      >
        <p>
          <span className="text-cyan">const</span> engineer = {'{'}
        </p>
        <p className="pl-4">role: &quot;creative engineer&quot;,</p>
        <p className="pl-4">
          focus: [&quot;frontend&quot;, &quot;ai&quot;],
        </p>
        <p>{'};'}</p>
      </div>
    </div>
  )
}

type AnnotationProps = {
  children: React.ReactNode
  className: string
  style: { x: MotionValue<number>; y: MotionValue<number> }
}

function Annotation({ children, className, style }: AnnotationProps) {
  return (
    <motion.div
      aria-hidden="true"
      style={style}
      className={`${className} glass-panel rounded-2xl px-4 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-silver`}
    >
      {children}
    </motion.div>
  )
}
