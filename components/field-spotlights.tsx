'use client'

import { useId, useState } from 'react'
import { heatCells } from '@/lib/heatmap'
import { FIELD_VIEWBOX, centroid, fields, statusMeta, toPoints, type FieldStatus } from '@/lib/fields'

type Props = {
  label: string
  only?: FieldStatus
  glow?: boolean
  showValues?: boolean
  focusable?: boolean
  fieldStyle?: (reveal: number) => React.CSSProperties
}

export function FieldSpotlights({ label, only, glow = true, showValues, focusable, fieldStyle }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const blurId = useId()
  const active = fields.find((f) => f.id === activeId)

  return (
    <>
      <svg
        viewBox={`0 0 ${FIELD_VIEWBOX.width} ${FIELD_VIEWBOX.height}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        role="group"
        aria-label={label || 'Illustrative farm map'}
        onClick={() => setActiveId(null)}
      >
        <filter id={blurId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        {fields.map((field, index) => {
          const dimmed = only !== undefined && field.status !== only
          const points = toPoints(field.points)
          const [cx, cy] = centroid(field.points)
          const isActive = field.id === activeId
          const name = `${field.name}, NDVI ${field.ndvi.toFixed(2)}, ${statusMeta[field.status].label}, illustrative`
          return (
            <g
              key={field.id}
              opacity={dimmed ? 0.25 : 1}
              className={dimmed ? undefined : 'field-hit'}
              tabIndex={focusable && !dimmed ? 0 : undefined}
              role={dimmed ? undefined : 'img'}
              aria-label={dimmed ? undefined : name}
              onPointerEnter={dimmed ? undefined : () => setActiveId(field.id)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setActiveId(null)}
              onFocus={() => setActiveId(field.id)}
              onBlur={() => setActiveId(null)}
              onClick={(e) => {
                e.stopPropagation()
                if (!dimmed) setActiveId(field.id)
              }}
            >
              <polygon points={points} fill="transparent" stroke="#F2F7F3" strokeOpacity={0.35} strokeWidth={1.5} />
              {!dimmed && glow && (
                <g style={fieldStyle?.(field.reveal)}>
                  <clipPath id={`${blurId}-${field.id}`}>
                    <polygon points={points} />
                  </clipPath>
                  <g clipPath={`url(#${blurId}-${field.id})`} opacity={isActive ? 1 : 0.9}>
                    <g filter={`url(#${blurId})`}>
                      {heatCells(field.points, field.ndvi, index).map((c) => (
                        <rect key={`${c.x}-${c.y}`} x={c.x} y={c.y} width={c.size} height={c.size} style={{ fill: c.color }} />
                      ))}
                    </g>
                  </g>
                  <polygon points={points} fill="none" stroke="#F2F7F3" strokeOpacity={isActive ? 1 : 0.5} strokeWidth={isActive ? 4 : 1.5} strokeLinejoin="round" />
                </g>
              )}
              {showValues && !dimmed && (
                <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fill="#F2F7F3" stroke="#04140D" strokeWidth={5} paintOrder="stroke" fontSize={28} className="font-sans font-extrabold">
                  {field.ndvi.toFixed(2)}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {active && (
        <div role="status" className="pointer-events-none absolute inset-x-2 bottom-2 mx-auto w-fit max-w-[calc(100%-1rem)] rounded-xl border border-primary/30 bg-background/95 px-3 py-2 text-center text-xs font-semibold text-foreground">
          <span className="block text-sm font-extrabold">{active.name}</span>
          <span className="flex flex-wrap items-center justify-center gap-x-2">
            <span className="size-2 rounded-full" style={{ background: statusMeta[active.status].color }} />
            {statusMeta[active.status].label}, NDVI {active.ndvi.toFixed(2)} (Illustrative)
          </span>
        </div>
      )}
    </>
  )
}
