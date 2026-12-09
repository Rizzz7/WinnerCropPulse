import { FieldMap } from '@/components/field-map'
import { SectionHeading } from '@/components/section-heading'
import { statusMeta, type FieldStatus } from '@/lib/fields'

const categories: { status: FieldStatus; title: string; body: string }[] = [
  { status: 'healthy', title: 'Green, healthy', body: 'Crop is in line with the seasonal pattern.' },
  { status: 'watch', title: 'Yellow, watch', body: 'Early signs of change; keep an eye on it.' },
  { status: 'alert', title: 'Red, high alert', body: 'Sharp stress signal; verify in the field.' },
]

export function FieldStatusSection() {
  return (
    <section id="status" aria-labelledby="status-title" className="bloom">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:py-16">
        <SectionHeading
          id="status-title"
          eyebrow="Field status"
          title="One farm map. Three clear categories."
          intro="Every field is placed in one of three groups, each with a colour and a written label."
        />

        <FieldMap
          mode="status"
          legend
          focusable
          label="Illustrative farm map with fields coloured by status: healthy, watch and high alert"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((c) => (
            <article data-reveal key={c.status} className="panel flex flex-col gap-4 rounded-2xl p-5">
              <FieldMap
                mode="status"
                only={c.status}
                label={`Illustrative map highlighting only ${statusMeta[c.status].label.toLowerCase()} fields`}
              />
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full" style={{ background: statusMeta[c.status].color }} aria-hidden="true" />
                <h3 className="text-lg font-bold">{c.title}</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">{c.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
