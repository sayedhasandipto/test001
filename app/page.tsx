import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { Experiments } from '@/components/site/experiments'
import { FeaturedProjects } from '@/components/site/featured-projects'
import { Hero } from '@/components/site/hero'
import { Journey } from '@/components/site/journey'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { TechStack } from '@/components/site/tech-stack'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-soft px-4 py-2 text-sm font-medium text-void focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <TechStack />
        <FeaturedProjects />
        <Journey />
        <Experiments />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
