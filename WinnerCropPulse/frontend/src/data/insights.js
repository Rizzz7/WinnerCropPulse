// Calculations on DEMO values. Replace enrich() inputs with Sentinel/CHIRPS/weather data later.
export const sum = (a) => a.reduce((x, y) => x + y, 0);
export const avg = (a) => (a.length ? sum(a) / a.length : 0);

export function enrich(p, i) {
  const s = p.satellite, t = p.assessment.trend;
  // 90 days of generated DEMO history, ending at the current values
  const line = (from, to) => Array.from({ length: 90 }, (_, d) => +(from + ((to - from) * d) / 89 + (d < 89 ? Math.sin(d / 4 + i) * to * 0.03 : 0)).toFixed(2));
  const rain = Array.from({ length: 90 }, (_, d) => ((d * 7 + i * 3) % 11 > 7 ? 2 + ((d + i) % 4) : 0));
  const daily = rain.slice(-30), rain30 = sum(daily), normal = 24;
  const history = { ndvi: line(t[0], s.ndvi), rain, health: line(t[0] / 0.009, p.health), moisture: line(s.moisture + (70 - p.health) / 4, s.moisture) };
  return { ...p, daily, history, rain30, rain7: sum(daily.slice(-7)),
    previousHealth: Math.round(t[2] / 0.009), change: +(s.ndvi - t[2]).toFixed(2),
    deviation: Math.round(((rain30 - normal) / normal) * 100), humidity: 52 + i * 2, wind: 6 + (i % 5) };
}

export function recommend(p, farmer) {
  const out = [], s = p.satellite;
  const add = (reason, action) => out.push({ reason, action });
  if (s.moisture < 25) add(`Soil moisture ${s.moisture}% is below the 25% demo threshold`, 'Review irrigation requirements');
  if (p.deviation < -20) add(`30-day rainfall is ${-p.deviation}% below normal`, 'Monitor rainfall and plan irrigation');
  if (p.change < -0.02) add(`NDVI fell by ${-p.change}`, 'Inspect the field for water, nutrient or pest stress');
  if (p.risk === 'Moderate' && farmer.status !== 'Active') add(`Moderate risk, loan ${farmer.status.toLowerCase()}`, 'Assess eligibility for a repayment extension');
  if (p.risk === 'Critical') add(`Critical classification, health ${p.health}%`, 'Arrange field assessment and explore insurer support');
  if (!out.length) add(`Health ${p.health}%, no demo threshold crossed`, 'Continue normal cultivation and irrigation schedule');
  return out;
}

// Demo loan terms, one loan per farmer
export const loan = (f) => {
  const emi = Math.round(f.amount / 24), paid = f.status === 'Overdue' ? 4 : 6;
  return { emi, paid: emi * paid, outstanding: f.amount - emi * paid, next: f.status === 'Overdue' ? '2026-11-15 (missed)' : '2027-01-15' };
};
export const inr = (n) => `₹${n.toLocaleString('en-IN')}`;
