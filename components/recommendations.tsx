import { Check, Info } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { statusMeta, type FieldStatus } from '@/lib/fields'

const columns: { status: FieldStatus; actions: string[] }[] = [
  { status: 'healthy', actions: ['Continue routine monitoring.'] },
  { status: 'watch', actions: ['Review rainfall and the next satellite image.', 'Contact the farmer.'] },
  {
    status: 'alert',
    actions: ['Arrange a field visit.', 'Check insurance or scheme eligibility.', 'Review support options under bank policy.'],
  },
]

export function Recommendations() {
  return (
    <section id="recommendations" aria-labelledby="rec-title" className="bloom">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:py-16">
        <SectionHeading id="rec-title" eyebrow="Recommendations" title="A clear next step for every colour" />
        <div className="grid gap-5 md:grid-cols-3">
          {columns.map((col) => {
            const meta = statusMeta[col.status]
            return (
              <article
                data-reveal
                key={col.status}
                className="panel flex flex-col gap-5 rounded-2xl p-6"
                style={{ borderTop: `3px solid ${meta.color}` }}
              >
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full" style={{ background: meta.color }} aria-hidden="true" />
                  <h3 className="text-lg font-bold">
                    {meta.short} · {meta.label}
                  </h3>
                </div>
                <ul className="flex flex-col gap-3">
                  {col.actions.map((a) => (
                    <li key={a} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
                      <Check className="mt-1 size-4 shrink-0" style={{ color: meta.color }} aria-hidden="true" />
                      {a}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
        <p className="glass flex items-center gap-3 self-start rounded-xl px-4 py-3 font-semibold">
          <Info className="size-5 shrink-0 text-primary" aria-hidden="true" />
          CropPulse supports decisions. The bank makes the final call.
        </p>
      </div>
    </section>
  )
}
