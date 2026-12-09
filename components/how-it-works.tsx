import { ArrowRight, CloudRain, Leaf, Radar, ScanSearch, Satellite, HandHeart } from 'lucide-react'
import { FieldMap } from '@/components/field-map'
import { RainfallChart } from '@/components/rainfall-chart'
import { SectionHeading } from '@/components/section-heading'

const steps = [
  { icon: Satellite, title: 'Capture', body: 'Sentinel-2 imagery and CHIRPS rainfall for each field.' },
  { icon: ScanSearch, title: 'Analyse', body: 'Compare greenness and rainfall with the seasonal pattern.' },
  { icon: HandHeart, title: 'Act', body: 'Flag fields that need attention and suggest next steps.' },
]

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:py-16">
      <SectionHeading
        id="how-title"
        eyebrow="How it works"
        title="How we read a field"
        intro="Two open satellite datasets, read together, give an extra signal on crop condition."
      />

      <div className="grid gap-6 md:grid-cols-2">
        <article data-reveal className="panel flex flex-col gap-5 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Leaf className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-bold">NDVI</h3>
              <p className="text-sm text-muted-foreground">Sentinel-2</p>
            </div>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            Measures vegetation greenness using red and near-infrared light.
          </p>
          <p className="glass w-fit rounded-lg px-3 py-2 font-mono text-sm text-foreground">
            {'(NIR − Red) / (NIR + Red)'}
          </p>
          <FieldMap
            mode="ndvi"
            showValues
            legend
            focusable
            label="Illustrative map of field polygons labelled with NDVI index values"
          />
        </article>

        <article data-reveal className="panel flex flex-col gap-5 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <CloudRain className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-bold">CHIRPS</h3>
              <p className="text-sm text-muted-foreground">Rainfall estimates</p>
            </div>
          </div>
          <p className="leading-relaxed text-muted-foreground">
            Satellite and weather-station rainfall estimates, showing whether the area got more or less rain than usual.
          </p>
          <p className="glass flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground">
            <Radar className="size-4 text-primary" aria-hidden="true" />
            Satellite + station blend
          </p>
          <RainfallChart />
        </article>
      </div>

      <ol className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        {steps.map((step, i) => (
          <li key={step.title} className="contents">
            <div data-reveal className="panel flex items-start gap-4 rounded-2xl p-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/60 text-primary">
                <step.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </div>
            {i < steps.length - 1 && (
              <ArrowRight className="mx-auto size-5 rotate-90 text-primary md:rotate-0" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
