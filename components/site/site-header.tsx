'use client'

import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Magnetic } from '@/components/motion/magnetic'
import { ScrollProgress } from '@/components/motion/scroll-progress'
import { NexusMark } from '@/components/site/nexus-mark'
import { navigationItems, profile } from '@/lib/portfolio'
import { cn } from '@/lib/styles'
import { useActiveSection } from '@/lib/use-active-section'

const sectionIds = navigationItems.map((item) => item.id)

export function SiteHeader() {
  const activeId = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6">
      <ScrollProgress />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/10 bg-void/70 p-2 backdrop-blur-xl sm:pr-3">
        <a
          href="#top"
          aria-label="Sayed Hasan Dipto, back to top"
          className="flex items-center gap-3 rounded-full text-soft"
        >
          <NexusMark />
          <span className="hidden font-sans text-sm font-semibold tracking-[0.2em] sm:block">{profile.brand}</span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navigationItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative block rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors',
                      isActive ? 'text-void' : 'text-silver hover:text-soft',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-section"
                        className="absolute inset-0 rounded-full bg-lime"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden sm:block">
            <a
              href="#contact"
              className="inline-flex rounded-full bg-soft px-5 py-2.5 text-sm font-semibold text-void transition-colors hover:bg-lime"
            >
              Let&apos;s Talk
            </a>
          </Magnetic>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 place-items-center rounded-full border border-white/15 text-soft md:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-panel mx-auto mt-3 max-w-6xl rounded-3xl p-3 md:hidden"
          >
            <ul>
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-2xl font-semibold text-soft hover:bg-white/5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
