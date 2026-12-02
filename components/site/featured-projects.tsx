import { ProjectCard } from '@/components/site/project-card'
import { SectionHeading } from '@/components/site/section-heading'
import { projects, type Project, type ProjectSize } from '@/lib/portfolio'

type NumberedProject = { project: Project; number: number }

const numbered: NumberedProject[] = projects.map((project, index) => ({ project, number: index + 1 }))

function withSize(size: ProjectSize): NumberedProject[] {
  return numbered.filter((item) => item.project.size === size)
}

export function FeaturedProjects() {
  const featured = withSize('feature')
  const standard = withSize('standard')
  const archive = withSize('archive')

  return (
    <section id="work" aria-labelledby="work-title" className="relative px-6 py-32 lg:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="03"
          label="Selected Work"
          id="work-title"
          title={['SELECTED WORKS.', 'BUILT WITH INTENT.']}
          accent={['INTENT.']}
        />

        <div className="mt-20 grid gap-20 lg:grid-cols-12 lg:items-start">
          {featured.map(({ project, number }) => (
            <ProjectCard key={project.title} project={project} number={number} variant="feature" className="lg:col-span-7" />
          ))}
          <div className="grid gap-20 lg:col-span-4 lg:col-start-9 lg:mt-48">
            {standard.map(({ project, number }) => (
              <ProjectCard key={project.title} project={project} number={number} variant="standard" />
            ))}
          </div>
        </div>

        {archive.length > 0 && (
          <div className="mt-32">
            <div className="mb-8 flex items-center justify-between gap-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-silver">Experimental archive</p>
              <p className="hidden font-mono text-xs text-silver sm:block">Scroll sideways</p>
            </div>
            <div
              role="region"
              aria-label="Experimental archive"
              tabIndex={0}
              className="snap-x snap-mandatory overflow-x-auto pb-6 [scrollbar-width:thin]"
            >
              <ul className="flex gap-6">
                {archive.map(({ project, number }) => (
                  <li key={project.title} className="w-[min(80vw,26rem)] shrink-0 snap-start">
                    <ProjectCard project={project} number={number} variant="archive" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
