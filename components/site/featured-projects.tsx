'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { PROJECT_ACCENTS, ProjectStageVisual, ProjectVisual } from '@/components/site/project-card'
import { SectionHeading } from '@/components/site/section-heading'
import { SocialIcon } from '@/components/site/social-icon'
import { projects } from '@/lib/portfolio'

const AUTO_CYCLE_MS = 5500

export function FeaturedProjects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const total = projects.length
  const activeProject = projects[activeIndex] ?? projects[0]
  const activeNumber = activeIndex + 1
  const activeNumberLabel = String(activeNumber).padStart(2, '0')
  const activeAccent = PROJECT_ACCENTS[activeIndex % PROJECT_ACCENTS.length]

  useEffect(() => {
    if (isPaused || isModalOpen || prefersReducedMotion || total <= 1) return

    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, AUTO_CYCLE_MS)

    return () => window.clearTimeout(timer)
  }, [activeIndex, isPaused, isModalOpen, prefersReducedMotion, total])

  useEffect(() => {
    if (!isModalOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen])

  function handlePrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  function handleNext() {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#0b0b0c] px-6 py-24 lg:py-32"
    >
      {/* Subtle architectural grid matching TechStack */}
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
        {/* Header Row matching Hero & Stack editorial balance */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="03"
            label="Selected Work"
            id="work-title"
            title={['SELECTED WORKS.', 'BUILT WITH INTENT.']}
            accent={['INTENT.']}
          />

          <div className="max-w-md lg:pb-1">
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Selected case studies, full-stack builds, and interactive experiments—engineered with clarity from system
              architecture to final motion.
            </p>
            <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor: activeAccent,
                  boxShadow: `0 0 10px ${activeAccent}`,
                }}
              />
              <span>
                Project {activeNumberLabel} / 0{total}
              </span>
              <span className="text-white/20">•</span>
              <span style={{ color: activeAccent }}>{activeProject.kicker}</span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Spatial Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left Column: Pointer-Parallax Orbital Showcase (Hero + Stack DNA) */}
          <div className="lg:col-span-7">
            <ProjectStageVisual
              project={activeProject}
              number={activeNumber}
              accent={activeAccent}
              onOpenModal={() => setIsModalOpen(true)}
            />
          </div>

          {/* Right Column: Reactive Glassmorphism Case Study Console */}
          <div
            aria-live="polite"
            style={{
              borderColor: `${activeAccent}33`,
            }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border bg-white/[0.03] p-8 backdrop-blur-xl transition-[border-color] duration-300 lg:col-span-5 lg:p-10"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full opacity-20 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: activeAccent }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={`console-${activeProject.title}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full"
                      style={{
                        backgroundColor: activeAccent,
                        boxShadow: `0 0 12px ${activeAccent}`,
                      }}
                    />
                    <p
                      className="font-mono text-xs font-medium uppercase tracking-[0.2em]"
                      style={{ color: activeAccent }}
                    >
                      {activeProject.kicker}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                    #{activeNumberLabel}
                  </span>
                </div>

                <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.03em] text-slate-100 sm:text-4xl">
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeProject.description}
                </p>

                {/* Stack Pills */}
                <div className="mt-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Architecture Stack</p>
                  <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-2">
                    {activeProject.stack.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2, delay: idx * 0.04 }}
                        style={{ borderColor: `${activeAccent}44` }}
                        className="rounded-full border bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-200"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Action CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{
                      backgroundColor: activeAccent,
                      color: '#0b0b0c',
                      boxShadow: `0 0 28px -8px ${activeAccent}`,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition hover:opacity-90"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>

                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-slate-200 transition hover:border-white/30 hover:text-white"
                  >
                    <SocialIcon id="github" className="size-3.5" />
                    <span>Source</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-slate-400 transition hover:border-white/25 hover:text-white"
                  >
                    <Sparkles aria-hidden="true" className="size-3.5" style={{ color: activeAccent }} />
                    <span>Blueprint</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Console Controls & Progress */}
            <div className="relative z-10 mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div className="flex flex-1 gap-2">
                {projects.map((proj, index) => {
                  const isActive = index === activeIndex
                  const color = PROJECT_ACCENTS[index % PROJECT_ACCENTS.length]
                  return (
                    <button
                      key={proj.title}
                      type="button"
                      aria-label={`Show ${proj.title}`}
                      onClick={() => setActiveIndex(index)}
                      className="flex flex-1 flex-col gap-1.5 text-left"
                    >
                      <span
                        className="font-mono text-[10px] transition-colors"
                        style={{ color: isActive ? color : '#64748b' }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-white/10">
                        {isActive && (
                          <motion.span
                            key={`work-progress-${proj.title}-${isPaused || isModalOpen ? 'paused' : 'run'}`}
                            className="absolute inset-y-0 left-0 rounded-full"
                            style={{ backgroundColor: color }}
                            initial={{ width: isPaused || isModalOpen || prefersReducedMotion ? '100%' : '0%' }}
                            animate={{ width: '100%' }}
                            transition={
                              isPaused || isModalOpen || prefersReducedMotion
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
                  onClick={handlePrev}
                  aria-label="Previous project"
                  className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition hover:border-white/35 hover:text-white"
                >
                  <ArrowLeft className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next project"
                  className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/[0.03] text-slate-300 transition hover:border-white/35 hover:text-white"
                >
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 5-Card Interactive Project Dock (matching Stack's bottom strip) */}
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {projects.map((project, index) => {
            const isActive = index === activeIndex
            const accent = PROJECT_ACCENTS[index % PROJECT_ACCENTS.length]
            const num = String(index + 1).padStart(2, '0')

            return (
              <button
                key={`dock-${project.title}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => {
                  setIsPaused(true)
                  setActiveIndex(index)
                }}
                onMouseLeave={() => setIsPaused(false)}
                style={{
                  borderColor: isActive ? `${accent}66` : 'rgba(255, 255, 255, 0.08)',
                  boxShadow: isActive ? `0 0 28px -12px ${accent}99` : 'none',
                }}
                className="flex flex-col justify-between rounded-2xl border bg-white/[0.02] p-4 text-left backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 hover:bg-white/[0.04]"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className="truncate font-mono text-[10px] font-medium uppercase tracking-[0.16em] transition-colors"
                    style={{ color: isActive ? accent : '#94a3b8' }}
                  >
                    {project.kicker}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">{num}</span>
                </div>

                <p className="mt-2 truncate text-sm font-semibold text-slate-100">{project.title}</p>

                <p className="mt-1.5 truncate font-mono text-[11px] text-slate-400">
                  {project.stack.join(' · ')}
                </p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Full Blueprint Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              style={{ borderColor: `${activeAccent}44` }}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border bg-[#101015] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close project blueprint"
                className="absolute right-5 top-5 z-20 grid size-9 place-items-center rounded-full border border-white/15 bg-[#0b0b0c]/85 text-slate-300 backdrop-blur-md transition hover:border-white/35 hover:text-white"
              >
                <X className="size-4" />
              </button>

              <div className="relative h-64 border-b border-white/10 bg-[#0b0b0e] sm:h-72">
                <ProjectVisual project={activeProject} numberLabel={activeNumberLabel} accent={activeAccent} />
              </div>

              <div className="p-7 sm:p-9">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full"
                    style={{
                      backgroundColor: activeAccent,
                      boxShadow: `0 0 10px ${activeAccent}`,
                    }}
                  />
                  <p className="font-mono text-xs uppercase tracking-[0.2em]" style={{ color: activeAccent }}>
                    {activeNumberLabel} · {activeProject.kicker}
                  </p>
                </div>

                <h3 id="project-modal-title" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white">
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeProject.description}
                </p>

                <ul aria-label="Technologies used" className="mt-6 flex flex-wrap gap-2">
                  {activeProject.stack.map((item) => (
                    <li
                      key={item}
                      style={{ borderColor: `${activeAccent}44` }}
                      className="rounded-full border bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{ backgroundColor: activeAccent, color: '#0b0b0c' }}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] transition hover:opacity-90"
                  >
                    <span>Open Live Demo</span>
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  </a>

                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-slate-200 transition hover:border-white/30 hover:text-white"
                  >
                    <SocialIcon id="github" className="size-3.5" />
                    <span>View Source</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
