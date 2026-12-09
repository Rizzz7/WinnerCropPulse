import { statusMeta } from '@/lib/fields'

export function StatusLegend({ className = '' }: { className?: string }) {
  return (
    <ul aria-label="Map legend" className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-foreground ${className}`}>
      {(['healthy', 'watch', 'alert'] as const).map((s) => (
        <li key={s} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full" style={{ background: statusMeta[s].color, boxShadow: `0 0 8px ${statusMeta[s].color}` }} />
          {statusMeta[s].label}
        </li>
      ))}
    </ul>
  )
}
