import { ndviGradient } from '@/lib/heatmap'

export function NdviScale() {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
      Low
      <span aria-hidden="true" className="h-2.5 w-32 rounded-full" style={{ background: ndviGradient }} />
      High NDVI
    </div>
  )
}
