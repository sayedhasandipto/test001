import { ArrowUp } from 'lucide-react'
import { NexusMark } from '@/components/site/nexus-mark'
import { navigationItems, profile } from '@/lib/portfolio'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 px-6 py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <NexusMark />
          <div>
            <p className="font-semibold tracking-[0.1em] text-soft">{profile.brand}</p>
            <p className="font-mono text-xs text-silver">{profile.brandLine}</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-xs uppercase tracking-[0.16em] text-silver">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="transition-colors hover:text-lime">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="#top"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-soft transition-colors hover:text-lime"
        >
          Back to top
          <ArrowUp aria-hidden="true" className="size-4" />
        </a>
      </div>
      <p className="mx-auto mt-12 max-w-7xl font-mono text-xs text-silver/70">
        © {year} {profile.name}. Designed and built with Next.js.
      </p>
    </footer>
  )
}
