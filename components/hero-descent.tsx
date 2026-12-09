'use client'

import { useEffect, useRef, useState } from 'react'
import { FieldSpotlights } from '@/components/field-spotlights'
import { StatusLegend } from '@/components/status-legend'

const ramp = (start: number, span: number) => `clamp(0, (var(--p) - ${start}) / ${span}, 1)`

export function HeroDescent() {
  const sectionRef = useRef<HTMLElement>(null)

  const [arrived, setArrived] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const update = () => {
      frame = 0
      if (reduced.matches) {
        section.style.setProperty('--p', '0')
        setArrived(false)
        return
      }
      const rect = section.getBoundingClientRect()
      const travel = rect.height - window.innerHeight
      const progress = travel > 0 ? Math.min(Math.max(-rect.top / travel, 0), 1) : 0
      section.style.setProperty('--p', progress.toFixed(4))
      setArrived(progress > 0.62)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    reduced.addEventListener('change', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      reduced.removeEventListener('change', update)
    }
  }, [])

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative h-[280svh] motion-reduce:h-svh"
      style={{ '--p': 0 } as React.CSSProperties}
    >
      <div className="sticky top-0 h-svh overflow-hidden [&_[role=status]]:bottom-28">
        {/* Space layer */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            transform: `scale(calc(1 + ${ramp(0, 0.5)} * 1.8))`,
            transformOrigin: '72% 78%',
            opacity: `calc(1 - ${ramp(0.32, 0.18)})`,
          }}
        >
          <img
            src="/images/orbit.png"
            alt="An Earth-observation satellite orbiting above the curve of the Earth over India"
            className="size-full object-cover object-[72%_center]"
            fetchPriority="high"
          />
        </div>

        {/* Scan beam from the satellite */}
        <div
          aria-hidden="true"
          className="absolute top-[34%] left-[68%] h-[70%] w-[46%] -translate-x-1/2 md:left-[69%] md:w-[30%]"
          style={{
            clipPath: 'polygon(48% 0, 52% 0, 100% 100%, 0 100%)',
            background:
              'linear-gradient(to bottom, color-mix(in oklab, var(--primary) 70%, transparent), color-mix(in oklab, var(--primary) 8%, transparent))',
            opacity: `calc((0.35 + ${ramp(0, 0.15)} * 0.5) * (1 - ${ramp(0.3, 0.15)}))`,
          }}
        />

        {/* Farmland layer */}
        <div
          className={`absolute inset-0 ${arrived ? '' : 'pointer-events-none [&_*]:pointer-events-none'}`}
          style={{
            opacity: ramp(0.32, 0.18),
            transform: `scale(calc(1.7 - ${ramp(0.32, 0.4)} * 0.7))`,
          }}
        >
          <img src="/images/farmland.png" alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-(--shade)" />
          <FieldSpotlights
            label="Illustrative farm map with field status spotlights"
            fieldStyle={(reveal) => ({ opacity: ramp(0.62 + reveal * 0.25, 0.06) })}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent"
          style={{ opacity: `calc(1 - ${ramp(0.15, 0.2)} * 0.8)` }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />

        {/* Hero copy */}
        <div
          className={`pointer-events-none relative mx-auto flex h-full max-w-6xl flex-col justify-end px-5 pb-24 md:justify-center md:pb-0 ${arrived ? 'invisible' : ''}`}
          style={{
            opacity: `calc(1 - ${ramp(0.08, 0.14)})`,
            transform: `translateY(calc(${ramp(0.08, 0.14)} * -40px))`,
          }}
        >
          <div className="flex max-w-xl flex-col gap-6">
            <p className="text-sm font-semibold tracking-widest text-primary uppercase">Agricultural Intelligence</p>
            <h1 id="hero-title" className="text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl md:text-6xl">
              CropPulse. See the stress. Save the harvest.
            </h1>
            <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
              Satellite-based crop intelligence for responsible lending and timely farmer support.
            </p>
          </div>
        </div>

        {/* Arrival caption */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-10 flex justify-center px-5"
          style={{ opacity: ramp(0.82, 0.1) }}
        >
          <div className="glass flex flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl px-5 py-3">
            <StatusLegend />
            <span className="text-xs font-semibold text-muted-foreground">Illustrative</span>
          </div>
        </div>

        <p
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold tracking-widest text-muted-foreground uppercase motion-reduce:hidden"
          style={{ opacity: `calc(1 - ${ramp(0.02, 0.06)})` }}
        >
          Scroll to descend
        </p>
      </div>
    </section>
  )
}
