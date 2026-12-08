// DEMO DATA ONLY. To use Supabase later, change getData() and keep these shapes.
export const RISKS = { Healthy: '#35a844', Moderate: '#f2a51a', Critical: '#e23d36', Stressed: '#ee7424' };
export const SCENE = { w: 773, h: 618 };
const ORIGIN = [30.62, 76.42]; // intended to be rural Punjab; check on screen
const farmers = [['F01', 'Gurpreet Singh', 'Rampur', 250000, 'Active'], ['F02', 'Harjit Kaur', 'Bhagwanpur', 180000, 'Active'], ['F03', 'Manoj Kumar', 'Sohana', 320000, 'Under review'], ['F04', 'Sunita Devi', 'Landran', 150000, 'Overdue']]
  .map(([id, name, village, amount, status], i) => ({ id, name, village, amount, status, district: 'Demo District, Punjab', phone: `+91 00000 0000${i + 1}`, email: `farmer${i + 1}@example.com`, bank: 'Demo Rural Bank', loanRef: `DEMO-LN-${1001 + i}` }));
// variety, sown, harvest, stage, previous, alternatives
const CROPS = {
  Wheat: ['HD 3086', '2026-11-05', '2027-04-10', 'Crown root initiation', 'Rice, Maize', 'Mustard, Chickpea'],
  Mustard: ['Pusa Bold', '2026-10-15', '2027-03-05', 'Vegetative', 'Cotton, Maize', 'Wheat, Barley'],
  Potato: ['Kufri Pukhraj', '2026-10-10', '2027-01-20', 'Tuber bulking', 'Rice, Wheat', 'Peas, Sunflower'],
};
// score, ndvi, health, moisture, reasons, actions, trend
const INFO = {
  Healthy: [18, 0.72, 'Good', 31, ['Vegetation in expected range', 'Adequate soil moisture'], ['Continue current schedule', 'Scout weekly for pests'], [0.45, 0.56, 0.65, 0.72]],
  Moderate: [52, 0.49, 'Stressed', 22, ['NDVI below seasonal level', 'Soil moisture declining'], ['Irrigate within 3 days', 'Check nutrient levels'], [0.58, 0.55, 0.52, 0.49]],
  Critical: [84, 0.28, 'Poor', 12, ['Sharp NDVI drop', 'Very low soil moisture'], ['Arrange a field visit', 'Irrigate urgently', 'Discuss options with the bank'], [0.61, 0.5, 0.38, 0.28]],
};
// farmer, crop, risk, acres (4 plots per row on the map)
const plots = [['F01', 'Wheat', 'Healthy', 3.2], ['F02', 'Mustard', 'Moderate', 2.4], ['F03', 'Potato', 'Critical', 1.8], ['F01', 'Mustard', 'Healthy', 2.1], ['F04', 'Wheat', 'Healthy', 4], ['F02', 'Potato', 'Critical', 1.6], ['F03', 'Wheat', 'Moderate', 3.7], ['F04', 'Mustard', 'Healthy', 2.9]]
  .map(([farmerId, crop, risk, acres], i) => {
    // Shared, offset corners give adjoining irregular fields. Move ORIGIN or paste surveyed coords.
    const r = Math.floor(i / 4), k = i % 4;
    const at = (y, x) => [ORIGIN[0] - y * 0.003 + ((x * 3 + y) % 4) * 0.00025, ORIGIN[1] + x * 0.0038 + ((y * 2 + x) % 3) * 0.0004];
    const [lat, lng] = at(r + 0.5, k + 0.5);
    const [score, ndvi, health, moisture, reasons, actions, trend] = INFO[risk];
    const [variety, sown, harvest, stage, previous, alternatives] = CROPS[crop];
    return {
      id: `CP-00${i + 1}`, farmerId, risk,
      coords: [at(r, k), at(r, k + 1), at(r + 1, k + 1), at(r + 1, k)],
      land: { acres, lat: lat.toFixed(5), lng: lng.toFixed(5), soil: i % 2 ? 'Sandy loam' : 'Alluvial loam', irrigation: i % 3 ? 'Tube well' : 'Canal', ownership: i % 4 === 3 ? 'Leased' : 'Owned' },
      crop: { name: crop, variety, sown, harvest, stage, previous, alternatives },
      satellite: { ndvi, health, moisture: moisture + (i % 4), rainfall: 4 + i, forecast: risk === 'Critical' ? 'Dry for 7 days' : 'Light showers possible', temperature: 19 + (i % 4), observed: '2026-12-05' },
      assessment: { score: score + (i % 5), reasons, actions, trend },
    };
  });
// name, demo health %, polygon traced on the illustrative landscape [y, x]
const FIELDS = [["North Field", 72, [[246, 42], [285, 178], [236, 236], [176, 100]]], ["West Field", 78, [[380, 10], [404, 148], [340, 236], [272, 62]]], ["NE Field", 74, [[490, 352], [510, 428], [456, 530], [428, 458]]], ["Central Field", 61, [[440, 262], [453, 318], [388, 412], [370, 362]]], ["East Field", 53, [[328, 272], [368, 378], [315, 452], [268, 352]]], ["Harvest Field", 42, [[390, 432], [410, 478], [356, 576], [334, 528]]], ["South Field", 24, [[364, 384], [386, 432], [320, 526], [296, 474]]], ["S Central Field", 55, [[262, 358], [306, 456], [260, 522], [214, 428]]]];
plots.forEach((p, i) => {
  const [name, health, coords] = FIELDS[i];
  const risk = health >= 70 ? 'Healthy' : health >= 50 ? 'Moderate' : health >= 35 ? 'Stressed' : 'Critical';
  const info = INFO[risk === 'Stressed' ? 'Moderate' : risk];
  const ndvi = +(health * 0.009).toFixed(2);
  Object.assign(p, { name, health, coords, risk });
  Object.assign(p.satellite, { ndvi, health: info[2], moisture: Math.round(health * 0.45) });
  p.assessment = { score: 100 - health, reasons: info[4], actions: info[5], trend: [...info[6].slice(0, 3), ndvi] };
});
export const getData = async () => ({ farmers, plots });
