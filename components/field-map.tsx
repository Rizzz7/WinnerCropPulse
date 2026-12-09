import { cn } from '@/lib/utils'
import { FieldSpotlights } from '@/components/field-spotlights'
import { NdviScale } from '@/components/ndvi-scale'
import { StatusLegend } from '@/components/status-legend'
import type { FieldStatus } from '@/lib/fields'

type FieldMapProps = {
  mode: 'status' | 'ndvi' | 'outline'
  only?: FieldStatus
  showValues?: boolean
  legend?: boolean
  focusable?: boolean
  className?: string
  label: string
}

export function FieldMap({ mode, only, showValues, legend, focusable, className, label }: FieldMapProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className={cn('relative aspect-[1376/768] overflow-hidden rounded-xl border border-border bg-[#0B2A1B]', className)}>
        <FieldSpotlights label={label} only={only} glow={mode !== 'outline'} showValues={showValues} focusable={focusable} />
        <span className="glass pointer-events-none absolute top-2 left-2 rounded-full px-2.5 py-1 text-xs font-semibold">
          Illustrative
        </span>
      </div>
      {legend && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <NdviScale />
          <StatusLegend />
        </div>
      )}
    </div>
  )
}
