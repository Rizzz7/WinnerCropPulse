import { BellRing, ClipboardCheck, Compass, Recycle } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const features = [
  {
    icon: ClipboardCheck,
    title: 'Pre-loan assessment',
    body: "An extra crop-condition signal before the bank's own checks.",
  },
  { icon: BellRing, title: 'Crop monitoring', body: 'Periodic tracking through the season, with alerts.' },
  { icon: Compass, title: 'Bank action guidance', body: 'Next steps when stress appears.' },
  {
    icon: Recycle,
    title: 'By-product marketplace',
    body: 'Connect farmers with buyers for usable residue.',
    proposed: true,
  },
]

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:py-16">
      <SectionHeading
        id="features-title"
        eyebrow="Features"
        title="The CropPulse Edge"
        intro="Four capabilities. One clearer picture of agricultural intelligence."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <article
            data-reveal
            key={f.title}
            className="panel flex flex-col gap-5 rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <span className="glow flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <f.icon className="size-6" aria-hidden="true" />
              </span>
              {f.proposed && (
                <span className="rounded-full border border-border px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                  Proposed
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-balance">{f.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{f.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
