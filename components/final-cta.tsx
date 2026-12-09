import { ArrowRight } from 'lucide-react'
import { FieldMap } from '@/components/field-map'
import { fields, statusMeta } from '@/lib/fields'

const sampleRows = [fields[0], fields[7], fields[10], fields[13]]

function DashboardPreview() {
  return (
    <div className="mx-auto w-full max-w-4xl [perspective:1600px]">
      <div
        className="glass glow grid gap-4 rounded-2xl p-4 motion-safe:transition-transform md:grid-cols-[1.4fr_1fr]"
        style={{ transform: 'rotateX(18deg) rotateZ(-2deg)', transformOrigin: 'center bottom' }}
      >
        <FieldMap mode="status" legend label="Illustrative dashboard preview map" />
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-sm font-bold">
            Fields
            <span className="text-xs font-semibold text-muted-foreground">Illustrative</span>
          </div>
          {sampleRows.map((f) => (
            <div key={f.id} className="flex items-center justify-between rounded-xl border border-border bg-background/60 px-3 py-2.5 text-sm">
              <span className="font-semibold">Field {f.id}</span>
              <span className="flex items-center gap-2 text-muted-foreground">
                NDVI {f.ndvi.toFixed(2)}
                <span
                  className="rounded-full px-2 py-0.5 text-xs font-bold text-primary-foreground"
                  style={{ background: statusMeta[f.status].color }}
                >
                  {statusMeta[f.status].label}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-5 py-12 text-center md:py-16">
      <DashboardPreview />
      <div className="flex flex-col items-center gap-8">
        <h2 id="cta-title" className="text-4xl font-extrabold text-balance md:text-6xl">
          Ready to check your fields?
        </h2>
        <a
          href="/dashboard"
          className="glow inline-flex items-center gap-3 rounded-full bg-primary px-10 py-5 text-lg font-extrabold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          Open dashboard
          <ArrowRight className="size-5" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
