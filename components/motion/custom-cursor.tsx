'use client'

import { motion, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'

const CURSOR_SIZE = 20
const INTERACTIVE_SELECTOR = 'a, button, [data-cursor]'

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)
  const x = useSpring(rawX, { stiffness: 500, damping: 40 })
  const y = useSpring(rawY, { stiffness: 500, damping: 40 })

  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)')
    const syncEnabled = () => setEnabled(query.matches)
    syncEnabled()
    query.addEventListener('change', syncEnabled)
    return () => query.removeEventListener('change', syncEnabled)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const root = document.documentElement
    root.classList.add('custom-cursor-active')

    const handleMove = (event: PointerEvent) => {
      rawX.set(event.clientX - CURSOR_SIZE / 2)
      rawY.set(event.clientY - CURSOR_SIZE / 2)
    }
    const handleOver = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null
      setHovering(Boolean(target?.closest(INTERACTIVE_SELECTOR)))
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerover', handleOver)
    return () => {
      root.classList.remove('custom-cursor-active')
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerover', handleOver)
    }
  }, [enabled, rawX, rawY])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference"
      style={{ x, y }}
    >
      <motion.div
        animate={{ scale: hovering ? 3 : 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="rounded-full bg-soft"
        style={{ width: CURSOR_SIZE, height: CURSOR_SIZE }}
      />
    </motion.div>
  )
}
