import { SplitText } from '@/components/motion/split-text'

type SectionHeadingProps = {
  index: string
  label: string
  id: string
  title: string[]
  accent?: string[]
}

export function SectionHeading({ index, label, id, title, accent }: SectionHeadingProps) {
  return (
    <div>
      <p className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-silver">
        <span className="text-lime">{index}</span>
        <span aria-hidden="true" className="h-px w-12 bg-white/20" />
        <span>{label}</span>
      </p>
      <h2
        id={id}
        className="mt-6 font-sans text-5xl font-bold uppercase leading-[0.92] tracking-[-0.045em] text-soft sm:text-6xl lg:text-7xl"
      >
        <SplitText lines={title} accent={accent} />
      </h2>
    </div>
  )
}
