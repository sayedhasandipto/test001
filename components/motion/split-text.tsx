'use client'

import { motion, type Variants } from 'motion/react'
import { cn } from '@/lib/styles'

const accentClassName = 'font-display font-normal italic normal-case tracking-[-0.02em] text-silver'

// Observed on the unclipped container: a word translated below its mask never intersects enough to trigger.
const wordVariants: Variants = {
  hidden: { y: '105%' },
  visible: (delay: number) => ({
    y: 0,
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
  }),
}

type SplitTextProps = {
  lines: string[]
  accent?: string[]
  className?: string
  delay?: number
}

export function SplitText({ lines, accent = [], className, delay = 0 }: SplitTextProps) {
  return (
    <span className={className}>
      <span className="sr-only">{lines.join(' ')}</span>
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {lines.map((line, lineIndex) => {
          const words = line.split(' ')
          return (
            <span key={lineIndex} className="block">
              {words.map((word, wordIndex) => (
                <span
                  key={wordIndex}
                  className="-mx-[0.02em] -my-[0.1em] inline-block overflow-hidden px-[0.02em] py-[0.1em] align-top"
                >
                  <motion.span
                    className={cn('inline-block', accent.includes(word) && accentClassName)}
                    variants={wordVariants}
                    custom={delay + lineIndex * 0.12 + wordIndex * 0.07}
                  >
                    {word}
                  </motion.span>
                </span>
              )).flatMap((node, wordIndex, nodes) =>
                wordIndex < nodes.length - 1 ? [node, ' '] : [node],
              )}
            </span>
          )
        })}
      </motion.span>
    </span>
  )
}
