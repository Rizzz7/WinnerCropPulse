export type FieldStatus = 'healthy' | 'watch' | 'alert'

export type Field = {
  id: string
  name: string
  points: [number, number][]
  status: FieldStatus
  ndvi: number
  reveal: number
}

/** Illustrative field outlines traced over /images/farmland.png (1376 x 768). */
export const FIELD_VIEWBOX = { width: 1376, height: 768 }

const rect = (x1: number, y1: number, x2: number, y2: number): [number, number][] => [
  [x1, y1],
  [x2, y1],
  [x2, y2],
  [x1, y2],
]

export const fields: Field[] = [
  { id: 'N1', name: 'North Cane', points: rect(406, 4, 540, 154), status: 'healthy', ndvi: 0.71, reveal: 0.05 },
  { id: 'N2', name: 'River Cane', points: rect(546, 4, 696, 154), status: 'healthy', ndvi: 0.74, reveal: 0.12 },
  { id: 'N3', name: 'Paddy East', points: [[572, 166], [684, 166], [684, 328], [598, 328], [562, 300]], status: 'healthy', ndvi: 0.78, reveal: 0.2 },
  { id: 'N4', name: 'Pulse Plot', points: rect(694, 172, 870, 244), status: 'healthy', ndvi: 0.69, reveal: 0.3 },
  { id: 'N5', name: 'Fallow Block', points: rect(692, 250, 888, 320), status: 'alert', ndvi: 0.22, reveal: 0.6 },
  { id: 'N6', name: 'Upper Dry', points: [[396, 164], [562, 164], [558, 262], [500, 248], [396, 206]], status: 'watch', ndvi: 0.44, reveal: 0.42 },
  { id: 'W1', name: 'West Paddy', points: [[6, 82], [88, 84], [130, 130], [146, 182], [146, 238], [6, 238]], status: 'healthy', ndvi: 0.7, reveal: 0.1 },
  { id: 'W2', name: 'Maize Strip', points: rect(110, 252, 304, 414), status: 'healthy', ndvi: 0.68, reveal: 0.25 },
  { id: 'W3', name: 'Central Paddy', points: [[308, 284], [440, 284], [464, 314], [464, 414], [284, 414]], status: 'healthy', ndvi: 0.76, reveal: 0.15 },
  { id: 'W4', name: 'Dry Patch', points: rect(38, 424, 262, 598), status: 'alert', ndvi: 0.27, reveal: 0.55 },
  { id: 'C1', name: 'South Paddy', points: rect(232, 424, 446, 600), status: 'healthy', ndvi: 0.77, reveal: 0.08 },
  { id: 'C2', name: 'Long Field', points: [[468, 334], [558, 410], [558, 598], [442, 598]], status: 'healthy', ndvi: 0.7, reveal: 0.35 },
  { id: 'C3', name: 'Stubble Rows', points: rect(550, 420, 668, 600), status: 'watch', ndvi: 0.41, reveal: 0.45 },
  { id: 'C4', name: 'Bank Plot', points: [[682, 432], [810, 432], [900, 600], [682, 600]], status: 'alert', ndvi: 0.3, reveal: 0.65 },
  { id: 'E1', name: 'Ploughed East', points: rect(906, 332, 1118, 420), status: 'watch', ndvi: 0.38, reveal: 0.5 },
  { id: 'E2', name: 'Vegetable Block', points: rect(918, 428, 1158, 596), status: 'healthy', ndvi: 0.72, reveal: 0.22 },
  { id: 'E3', name: 'Wheat East', points: rect(1132, 318, 1318, 410), status: 'watch', ndvi: 0.46, reveal: 0.4 },
  { id: 'E4', name: 'Mustard', points: rect(1188, 420, 1372, 594), status: 'watch', ndvi: 0.52, reveal: 0.48 },
  { id: 'S1', name: 'Roadside Paddy', points: rect(4, 652, 272, 764), status: 'healthy', ndvi: 0.73, reveal: 0.18 },
  { id: 'S2', name: 'Golden Wheat', points: rect(268, 648, 480, 764), status: 'watch', ndvi: 0.48, reveal: 0.38 },
  { id: 'S3', name: 'South Fallow', points: rect(488, 648, 680, 764), status: 'alert', ndvi: 0.25, reveal: 0.6 },
  { id: 'S4', name: 'Canal Greens', points: rect(690, 644, 932, 764), status: 'healthy', ndvi: 0.7, reveal: 0.28 },
]

export const statusMeta: Record<FieldStatus, { label: string; short: string; color: string }> = {
  healthy: { label: 'Healthy', short: 'Green', color: 'var(--status-healthy)' },
  watch: { label: 'Watch', short: 'Yellow', color: 'var(--status-watch)' },
  alert: { label: 'High alert', short: 'Red', color: 'var(--status-alert)' },
}

export function toPoints(points: [number, number][]) {
  return points.map(([x, y]) => `${x},${y}`).join(' ')
}

export function centroid(points: [number, number][]): [number, number] {
  const sum = points.reduce(([ax, ay], [x, y]) => [ax + x, ay + y], [0, 0])
  return [sum[0] / points.length, sum[1] / points.length]
}
