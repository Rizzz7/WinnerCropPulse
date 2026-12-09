const weeks = [18, 32, 12, -8, -22, -35, -14, 6, 24, 10, -6, -18]

export function RainfallChart() {
  const width = 480
  const height = 240
  const mid = height / 2
  const barWidth = width / weeks.length
  const scale = (mid - 24) / 40

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-background/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs font-semibold">
        <span className="text-muted-foreground">Weekly rainfall vs. usual, monsoon season</span>
        <span className="glass rounded-full px-2.5 py-1 text-muted-foreground">Illustrative</span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label="Illustrative bar chart of weekly rainfall above and below the usual amount across twelve weeks"
      >
        <line x1={0} x2={width} y1={mid} y2={mid} stroke="var(--foreground)" strokeOpacity={0.35} strokeDasharray="4 4" />
        {weeks.map((value, i) => {
          const h = Math.abs(value) * scale
          const above = value >= 0
          return (
            <rect
              key={i}
              x={i * barWidth + barWidth * 0.2}
              y={above ? mid - h : mid}
              width={barWidth * 0.6}
              height={h}
              rx={4}
              fill={above ? 'var(--primary)' : 'var(--foreground)'}
              fillOpacity={above ? 0.85 : 0.3}
            />
          )
        })}
        <text x={4} y={16} className="fill-muted-foreground font-sans" fontSize={13}>
          More rain than usual
        </text>
        <text x={4} y={height - 6} className="fill-muted-foreground font-sans" fontSize={13}>
          Less rain than usual
        </text>
      </svg>
    </div>
  )
}
