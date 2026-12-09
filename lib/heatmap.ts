/* NDVI colour scale, low to high. */
const stops: [number, string][] = [
  [0.15, '#8f3f1f'],
  [0.28, '#a9561f'],
  [0.38, '#c08a2c'],
  [0.48, '#d6c24a'],
  [0.6, '#98c250'],
  [0.7, '#4fa043'],
  [0.82, '#1f7a38'],
]

export const ndviGradient = `linear-gradient(90deg, ${stops.map(([, c]) => c).join(', ')})`

function ndviColor(value: number) {
  const i = stops.findIndex(([v]) => v >= value)
  if (i === 0) return stops[0][1]
  if (i < 0) return stops[stops.length - 1][1]
  const [v0, c0] = stops[i - 1]
  const [v1, c1] = stops[i]
  const t = Math.round(((value - v0) / (v1 - v0)) * 100)
  return `color-mix(in srgb, ${c1} ${t}%, ${c0})`
}

/** Patchy cells around a field's NDVI value. Sample variation only, not measured data. */
export function heatCells(points: [number, number][], ndvi: number, seed: number) {
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const size = 44
  const cells: { x: number; y: number; size: number; color: string }[] = []
  let n = seed + 1
  for (let y = Math.min(...ys) - size; y < Math.max(...ys) + size; y += size) {
    for (let x = Math.min(...xs) - size; x < Math.max(...xs) + size; x += size) {
      n = (n * 16807) % 2147483647
      const jitter = ((n % 1000) / 1000 - 0.5) * 0.2
      cells.push({ x, y, size: size + 1, color: ndviColor(ndvi + jitter) })
    }
  }
  return cells
}
