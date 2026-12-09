type SectionHeadingProps = {
  eyebrow: string
  title: string
  id: string
  intro?: string
}

export function SectionHeading({ eyebrow, title, id, intro }: SectionHeadingProps) {
  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <p className="text-sm font-semibold tracking-widest text-primary uppercase">{eyebrow}</p>
      <h2 id={id} className="text-3xl leading-tight font-extrabold text-balance md:text-5xl">
        {title}
      </h2>
      {intro && <p className="text-lg leading-relaxed text-pretty text-muted-foreground">{intro}</p>}
    </div>
  )
}
