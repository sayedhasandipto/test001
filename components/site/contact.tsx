'use client'

import { ArrowUpRight, Check, Copy, Mail, Send, Sparkles } from 'lucide-react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { type FormEvent, type PointerEvent, useEffect, useRef, useState } from 'react'
import { Magnetic } from '@/components/motion/magnetic'
import { SectionHeading } from '@/components/site/section-heading'
import { SocialIcon } from '@/components/site/social-icon'
import { profile, socialLinks } from '@/lib/portfolio'

type TopicOption = {
  id: string
  label: string
  color: string
  hint: string
}

const TOPICS: TopicOption[] = [
  { id: 'frontend', label: 'Frontend & UI', color: '#22d3ee', hint: 'Interfaces, motion & design systems' },
  { id: 'fullstack', label: 'Full-Stack Build', color: '#c084fc', hint: 'End-to-end web apps & APIs' },
  { id: 'ai', label: 'AI Integration', color: '#f87171', hint: 'LLM workflows & intelligent UX' },
  { id: 'role', label: 'Full-Time Role', color: '#a3e635', hint: 'Product engineering teams' },
]

export function Contact() {
  const profileLinks = socialLinks.filter((link) => link.id !== 'email')

  const [selectedTopicId, setSelectedTopicId] = useState(TOPICS[0].id)
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedBrief, setCopiedBrief] = useState(false)
  const [transmitted, setTransmitted] = useState(false)

  const prefersReducedMotion = useReducedMotion()
  const activeTopic = TOPICS.find((t) => t.id === selectedTopicId) ?? TOPICS[0]

  useEffect(() => {
    if (!copiedEmail) return
    const timer = window.setTimeout(() => setCopiedEmail(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copiedEmail])

  useEffect(() => {
    if (!copiedBrief) return
    const timer = window.setTimeout(() => setCopiedBrief(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copiedBrief])

  useEffect(() => {
    if (!transmitted) return
    const timer = window.setTimeout(() => setTransmitted(false), 4500)
    return () => window.clearTimeout(timer)
  }, [transmitted])

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
    } catch {
      setCopiedEmail(false)
    }
  }

  function buildMailtoUrl() {
    const subject = encodeURIComponent(
      `[Portfolio] ${activeTopic.label}${senderName.trim() ? ` — from ${senderName.trim()}` : ''}`,
    )
    const bodyLines = [
      `Topic: ${activeTopic.label}`,
      senderName.trim() ? `Name: ${senderName.trim()}` : null,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : null,
      '',
      message.trim() || 'Hi Sayed, I would love to discuss a project or opportunity with you.',
    ].filter((line): line is string => line !== null)

    return `mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`
  }

  async function handleCopyBrief() {
    const brief = [
      `To: ${profile.email}`,
      `Topic: ${activeTopic.label}`,
      senderName.trim() ? `From: ${senderName.trim()} (${senderEmail.trim() || 'no email provided'})` : null,
      `Message: ${message.trim() || '(empty)'}`,
    ]
      .filter(Boolean)
      .join('\n')

    try {
      await navigator.clipboard.writeText(brief)
      setCopiedBrief(true)
    } catch {
      setCopiedBrief(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTransmitted(true)
    window.location.href = buildMailtoUrl()
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden border-t border-white/[0.06] bg-[#0b0b0c] px-6 py-24 lg:py-32"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 35%, transparent 100%)',
        }}
      />

      {/* Reactive Aurora Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[min(110vw,54rem)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[150px] transition-colors duration-700"
        style={{ backgroundColor: activeTopic.color }}
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Balanced Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            label="Contact"
            id="contact-title"
            title={["LET'S CREATE", "WHAT'S NEXT."]}
            accent={['NEXT.']}
          />

          <div className="max-w-md lg:pb-1">
            <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
              Tell me what you are building, the problem it solves, and where it should go next. A short message is a
              great place to start.
            </p>
            <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
              <span
                aria-hidden="true"
                className="size-2 animate-pulse rounded-full bg-[#a3e635]"
                style={{ boxShadow: '0 0 12px #a3e635' }}
              />
              <span className="text-[#a3e635]">Signal Open</span>
              <span className="text-white/20">•</span>
              <span className="truncate">{profile.availability}</span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Transmission Stage */}
        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Orbital Signal Beacon & Direct Channels */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* Orbital Signal Beacon Card */}
            <div
              style={{ borderColor: `${activeTopic.color}33` }}
              className="relative overflow-hidden rounded-[2rem] border bg-white/[0.025] p-6 backdrop-blur-xl transition-[border-color] duration-300 sm:p-8"
            >
              <SignalBeacon color={activeTopic.color} reduceMotion={Boolean(prefersReducedMotion)} />

              {/* Direct Email Copy / Launch Pod */}
              <div className="relative z-10 mt-4 rounded-2xl border border-white/10 bg-[#0b0b0f]/85 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    Direct Channel
                  </span>
                  <span className="font-mono text-[10px] text-[#a3e635]">Reply &lt; 24h</span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2.5 font-mono text-sm text-slate-100 transition-colors hover:text-white sm:text-base"
                  >
                    <Mail aria-hidden="true" className="size-4" style={{ color: activeTopic.color }} />
                    <span>{profile.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    style={{
                      borderColor: copiedEmail ? '#a3e635' : 'rgba(255, 255, 255, 0.14)',
                      color: copiedEmail ? '#a3e635' : '#cbd5e1',
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition hover:border-white/30"
                  >
                    {copiedEmail ? (
                      <>
                        <Check aria-hidden="true" className="size-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="size-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <span role="status" className="sr-only">
                  {copiedEmail ? 'Email address copied to clipboard' : ''}
                </span>
              </div>
            </div>

            {/* Social Network Cards */}
            <div className="grid grid-cols-3 gap-3">
              {profileLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-4 backdrop-blur-md transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between text-slate-400 transition-colors group-hover:text-white">
                    <SocialIcon id={link.id} className="size-4" />
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                  <span className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300 group-hover:text-white">
                    {link.label}
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Transmission Composer Console */}
          <div
            style={{ borderColor: `${activeTopic.color}33` }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] border bg-white/[0.03] p-7 backdrop-blur-xl transition-[border-color] duration-300 sm:p-10 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full opacity-15 blur-3xl transition-colors duration-500"
              style={{ backgroundColor: activeTopic.color }}
            />

            <form onSubmit={handleSubmit} className="relative z-10 flex h-full flex-col justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2 rounded-full"
                      style={{
                        backgroundColor: activeTopic.color,
                        boxShadow: `0 0 12px ${activeTopic.color}`,
                      }}
                    />
                    <span
                      className="font-mono text-xs font-medium uppercase tracking-[0.2em]"
                      style={{ color: activeTopic.color }}
                    >
                      Transmission Composer
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                    {activeTopic.hint}
                  </span>
                </div>

                {/* Interactive Topic Selector Pills */}
                <div className="mt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    01 · Select Mission Scope
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const isActive = topic.id === activeTopic.id
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => setSelectedTopicId(topic.id)}
                          style={{
                            borderColor: isActive ? topic.color : 'rgba(255, 255, 255, 0.12)',
                            color: isActive ? topic.color : '#94a3b8',
                            boxShadow: isActive ? `0 0 22px -6px ${topic.color}` : 'none',
                          }}
                          className="rounded-full border bg-[#101016]/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-all duration-200 hover:border-white/30"
                        >
                          {topic.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Input Fields */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400"
                    >
                      02 · Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b0b0f]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-white/35 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400"
                    >
                      03 · Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="alex@studio.dev"
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b0b0f]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-white/35 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-brief"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400"
                  >
                    04 · Project Brief or Message
                  </label>
                  <textarea
                    id="contact-brief"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your timeline, goals, or the problem you want to solve together..."
                    className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-[#0b0b0f]/80 px-4 py-3.5 text-sm leading-relaxed text-slate-100 placeholder:text-slate-600 focus:border-white/35 focus:outline-none"
                  />
                </div>
              </div>

              {/* Action Bar & Status Feedback */}
              <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <button
                      type="submit"
                      style={{
                        backgroundColor: activeTopic.color,
                        color: '#0b0b0c',
                        boxShadow: `0 0 32px -8px ${activeTopic.color}`,
                      }}
                      className="group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] transition hover:brightness-110"
                    >
                      <Send aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                      <span>Send Transmission</span>
                    </button>
                  </Magnetic>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-3.5 font-mono text-xs uppercase tracking-[0.12em] text-slate-300 transition hover:border-white/30 hover:text-white"
                  >
                    {copiedBrief ? (
                      <>
                        <Check aria-hidden="true" className="size-3.5 text-[#a3e635]" />
                        <span className="text-[#a3e635]">Brief Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="size-3.5" />
                        <span>Copy Brief</span>
                      </>
                    )}
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {transmitted ? (
                    <motion.p
                      key="sent"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#a3e635]"
                    >
                      <Sparkles aria-hidden="true" className="size-3.5" />
                      <span>Launching mail client...</span>
                    </motion.p>
                  ) : (
                    <motion.p
                      key="meta"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500"
                    >
                      Direct · {activeTopic.label}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </div>

        {/* Grand Signature Banner */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-white/[0.08] bg-white/[0.02] px-7 py-8 backdrop-blur-md sm:flex-row sm:items-center sm:px-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
              Sign-Off // {profile.brand}
            </p>
            <p className="mt-2 font-display text-4xl italic leading-none text-slate-100 sm:text-5xl">
              {profile.name}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 sm:items-end">
            <p className="max-w-sm text-sm text-slate-400 sm:text-right">{profile.brandLine}</p>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#a3e635] transition hover:brightness-125"
            >
              <span>Quick Email</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:rotate-45"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Interactive Orbital Signal Beacon                                          */
/* -------------------------------------------------------------------------- */
function SignalBeacon({ color, reduceMotion }: { color: string; reduceMotion: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const springX = useSpring(rawX, { stiffness: 90, damping: 20 })
  const springY = useSpring(rawY, { stiffness: 90, damping: 20 })
  const shiftX = useTransform(springX, [-1, 1], [-10, 10])
  const shiftY = useTransform(springY, [-1, 1], [-10, 10])

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const el = ref.current
    if (!el || reduceMotion || event.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    rawX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    rawY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onPointerMove={handleMove}
      onPointerLeave={() => {
        rawX.set(0)
        rawY.set(0)
      }}
      className="relative mx-auto flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b0b10]"
    >
      {/* Subtle Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Ambient Color Glow */}
      <div
        className="absolute size-40 rounded-full opacity-25 blur-3xl transition-colors duration-500"
        style={{ backgroundColor: color }}
      />

      {/* Expanding Radar Ping Waves */}
      {!reduceMotion &&
        [0, 1.2, 2.4].map((delay) => (
          <motion.span
            key={delay}
            className="absolute size-20 rounded-full border"
            style={{ borderColor: color }}
            initial={{ scale: 0.6, opacity: 0.65 }}
            animate={{ scale: 2.6, opacity: 0 }}
            transition={{ duration: 3.6, delay, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}

      {/* Counter-Rotating Precision Reticle */}
      <motion.div
        style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
        className="relative grid size-44 place-items-center"
      >
        <motion.svg
          viewBox="0 0 200 200"
          className="size-full overflow-visible"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          style={{ filter: `drop-shadow(0 0 10px ${color})` }}
        >
          <g stroke={color} fill="none" strokeLinecap="round">
            <circle cx="100" cy="100" r="88" strokeWidth="0.9" strokeDasharray="4 6" strokeOpacity="0.65" />
            <circle cx="100" cy="100" r="64" strokeWidth="1" strokeOpacity="0.45" />
            <polygon points="100,24 176,100 100,176 24,100" strokeWidth="0.9" strokeOpacity="0.55" />
            <rect x="48" y="48" width="104" height="104" strokeWidth="0.8" strokeOpacity="0.35" />
          </g>
        </motion.svg>

        {/* Center Pulsing Beacon Orb */}
        <div
          className="absolute grid size-14 place-items-center rounded-full border bg-[#0b0b0c]/90 backdrop-blur-md transition-colors duration-300"
          style={{
            borderColor: `${color}88`,
            boxShadow: `0 0 28px -4px ${color}`,
          }}
        >
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em]" style={{ color }}>
            {profile.initials}
          </span>
        </div>
      </motion.div>

      {/* Corner HUD Labels */}
      <span className="absolute left-3.5 top-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
        Beacon // 06
      </span>
      <span
        className="absolute bottom-3 right-3.5 font-mono text-[10px] uppercase tracking-[0.16em]"
        style={{ color }}
      >
        Ready to Connect
      </span>
    </div>
  )
}
