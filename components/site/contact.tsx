import { ArrowUpRight } from 'lucide-react'
import { Magnetic } from '@/components/motion/magnetic'
import { CopyEmailButton } from '@/components/site/copy-email-button'
import { SectionHeading } from '@/components/site/section-heading'
import { SocialIcon } from '@/components/site/social-icon'
import { profile, socialLinks } from '@/lib/portfolio'

export function Contact() {
  const profileLinks = socialLinks.filter((link) => link.id !== 'email')

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden px-6 py-32 lg:py-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[min(120vw,56rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet/20 blur-[140px]"
      />
      <ContactGeometry />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          index="06"
          label="Contact"
          id="contact-title"
          title={["LET'S CREATE", "WHAT'S NEXT."]}
          accent={["NEXT."]}
        />
        <p className="mt-10 max-w-2xl text-xl leading-relaxed text-silver">
          Tell me what you are building, the problem it solves, and where it should go next. A short message is a good
          place to start.
        </p>

        <div className="mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-4 rounded-full bg-lime px-8 py-5 text-xl font-semibold text-void transition hover:brightness-110"
            >
              Start a conversation
              <ArrowUpRight aria-hidden="true" className="size-6 transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </Magnetic>
          <CopyEmailButton email={profile.email} />
        </div>

        <ul aria-label="Social links" className="mt-16 flex flex-wrap gap-3">
          {profileLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-3 rounded-full border border-white/10 px-5 py-3 font-medium text-soft transition-colors hover:border-cyan hover:text-cyan"
              >
                <SocialIcon id={link.id} className="size-4" />
                {link.label}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-24 font-display text-5xl italic text-soft sm:text-6xl">{profile.name}</p>
      </div>
    </section>
  )
}

function ContactGeometry() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 top-16 size-[28rem] md:right-0 lg:size-[36rem]"
    >
      <div
        className="absolute inset-0 animate-orbit rounded-full border border-dashed border-soft/15"
        style={{ animationDuration: '50s' }}
      />
      <div
        className="absolute inset-[12%] animate-orbit rounded-full border border-violet/50"
        style={{ animationDuration: '26s', animationDirection: 'reverse' }}
      >
        <span className="absolute left-0 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_30px_6px_rgba(215,255,100,0.35)]" />
      </div>
      <div className="absolute inset-[30%] rotate-45 border border-cyan/50" />
    </div>
  )
}
