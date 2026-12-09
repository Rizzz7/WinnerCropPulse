// ============================================================
// CropPulse — Illustrative demonstration data
// All figures and coordinates are demonstration data only.
// ============================================================

// Center: agricultural plains of Punjab, India — visible on Esri World Imagery
export const MAP_CENTER = [30.7333, 76.7660];
export const MAP_ZOOM = 14;

// Risk palette shared by map + UI
export const RISK = {
  healthy: { key: 'healthy', label: 'Healthy', color: '#5E8F4E', fillOpacity: 0.45 },
  moderate: { key: 'moderate', label: 'Moderate Risk', color: '#C9A227', fillOpacity: 0.5 },
  critical: { key: 'critical', label: 'Critical', color: '#A8413A', fillOpacity: 0.55 },
};

// Agricultural plot polygons — illustrative field boundaries
// Each polygon is a small quadrilateral representing a parcel of farmland.
export const PLOTS = [
  {
    id: 'CP-001',
    crop: 'Wheat',
    area: 4.8,
    risk: 'healthy',
    ndvi: 0.72,
    rainfall: 42,
    location: '30.7345° N, 76.7612° E',
    farmer: 'Green Valley Co-op',
    loanStatus: 'Active',
    sownOn: '2025-11-04',
    coords: [
      [30.7348, 76.7580], [30.7372, 76.7592],
      [30.7366, 76.7635], [30.7342, 76.7623],
    ],
  },
  {
    id: 'CP-002',
    crop: 'Rice',
    area: 6.2,
    risk: 'healthy',
    ndvi: 0.68,
    rainfall: 58,
    location: '30.7290° N, 76.7710° E',
    farmer: 'Singh Agro Farms',
    loanStatus: 'Active',
    sownOn: '2025-06-12',
    coords: [
      [30.7298, 76.7695], [30.7318, 76.7710],
      [30.7308, 76.7745], [30.7288, 76.7730],
    ],
  },
  {
    id: 'CP-003',
    crop: 'Cotton',
    area: 3.4,
    risk: 'critical',
    ndvi: 0.28,
    rainfall: 11,
    location: '30.7398° N, 76.7680° E',
    farmer: 'Mahindra Crop Co.',
    loanStatus: 'Under review',
    sownOn: '2025-05-20',
    coords: [
      [30.7395, 76.7662], [30.7415, 76.7678],
      [30.7405, 76.7710], [30.7385, 76.7694],
    ],
  },
  {
    id: 'CP-004',
    crop: 'Maize',
    area: 5.1,
    risk: 'healthy',
    ndvi: 0.74,
    rainfall: 47,
    location: '30.7260° N, 76.7580° E',
    farmer: 'Punjab Farmers Union',
    loanStatus: 'Active',
    sownOn: '2025-07-02',
    coords: [
      [30.7262, 76.7560], [30.7282, 76.7578],
      [30.7274, 76.7610], [30.7254, 76.7592],
    ],
  },
  {
    id: 'CP-005',
    crop: 'Sugarcane',
    area: 7.8,
    risk: 'moderate',
    ndvi: 0.49,
    rainfall: 23,
    location: '30.7420° N, 76.7600° E',
    farmer: 'Doaba Sugar Co-op',
    loanStatus: 'Active',
    sownOn: '2025-04-15',
    coords: [
      [30.7422, 76.7580], [30.7448, 76.7598],
      [30.7438, 76.7635], [30.7412, 76.7617],
    ],
  },
  {
    id: 'CP-006',
    crop: 'Wheat',
    area: 4.3,
    risk: 'healthy',
    ndvi: 0.70,
    rainfall: 44,
    location: '30.7240° N, 76.7650° E',
    farmer: 'Green Valley Co-op',
    loanStatus: 'Active',
    sownOn: '2025-11-08',
    coords: [
      [30.7242, 76.7630], [30.7260, 76.7648],
      [30.7252, 76.7682], [30.7234, 76.7664],
    ],
  },
  {
    id: 'CP-007',
    crop: 'Mustard',
    area: 2.9,
    risk: 'moderate',
    ndvi: 0.45,
    rainfall: 19,
    location: '30.7320° N, 76.7550° E',
    farmer: 'Harvest Partners',
    loanStatus: 'Active',
    sownOn: '2025-10-22',
    coords: [
      [30.7322, 76.7530], [30.7340, 76.7548],
      [30.7332, 76.7580], [30.7314, 76.7562],
    ],
  },
  {
    id: 'CP-008',
    crop: 'Rice',
    area: 5.6,
    risk: 'healthy',
    ndvi: 0.66,
    rainfall: 52,
    location: '30.7455° N, 76.7720° E',
    farmer: 'Singh Agro Farms',
    loanStatus: 'Active',
    sownOn: '2025-06-18',
    coords: [
      [30.7452, 76.7700], [30.7472, 76.7718],
      [30.7462, 76.7750], [30.7442, 76.7732],
    ],
  },
  {
    id: 'CP-009',
    crop: 'Cotton',
    area: 3.8,
    risk: 'critical',
    ndvi: 0.31,
    rainfall: 9,
    location: '30.7220° N, 76.7700° E',
    farmer: 'Mahindra Crop Co.',
    loanStatus: 'Flagged',
    sownOn: '2025-05-25',
    coords: [
      [30.7222, 76.7680], [30.7240, 76.7698],
      [30.7232, 76.7730], [30.7214, 76.7712],
    ],
  },
  {
    id: 'CP-010',
    crop: 'Maize',
    area: 4.6,
    risk: 'healthy',
    ndvi: 0.69,
    rainfall: 40,
    location: '30.7475° N, 76.7580° E',
    farmer: 'Punjab Farmers Union',
    loanStatus: 'Active',
    sownOn: '2025-07-05',
    coords: [
      [30.7472, 76.7560], [30.7492, 76.7578],
      [30.7482, 76.7612], [30.7462, 76.7594],
    ],
  },
  {
    id: 'CP-011',
    crop: 'Soybean',
    area: 3.2,
    risk: 'moderate',
    ndvi: 0.47,
    rainfall: 21,
    location: '30.7360° N, 76.7745° E',
    farmer: 'Harvest Partners',
    loanStatus: 'Active',
    sownOn: '2025-06-28',
    coords: [
      [30.7362, 76.7725], [30.7380, 76.7742],
      [30.7370, 76.7775], [30.7352, 76.7758],
    ],
  },
  {
    id: 'CP-012',
    crop: 'Wheat',
    area: 5.0,
    risk: 'healthy',
    ndvi: 0.71,
    rainfall: 46,
    location: '30.7195° N, 76.7620° E',
    farmer: 'Green Valley Co-op',
    loanStatus: 'Active',
    sownOn: '2025-11-06',
    coords: [
      [30.7198, 76.7600], [30.7218, 76.7618],
      [30.7210, 76.7650], [30.7190, 76.7632],
    ],
  },
];

// Portfolio statistics — demonstration figures
export const STATS = [
  { id: 'plots', label: 'Total Monitored Plots', value: 248, icon: 'Layers', tone: 'navy' },
  { id: 'healthy', label: 'Healthy', value: 176, icon: 'Leaf', tone: 'healthy', delta: '+4 this week' },
  { id: 'moderate', label: 'Moderate Risk', value: 49, icon: 'AlertTriangle', tone: 'moderate', delta: '+2 this week' },
  { id: 'critical', label: 'Critical', value: 23, icon: 'AlertOctagon', tone: 'critical', delta: '+1 this week' },
  { id: 'recovery', label: 'Recovery Actions', value: 12, icon: 'LifeBuoy', tone: 'navy', delta: '3 in progress' },
];

// Recommendations & Alerts
export const ALERTS = [
  {
    id: 'A1',
    plotId: 'CP-003',
    risk: 'critical',
    title: 'Critical crop stress detected',
    description: 'NDVI dropped to 0.28 over 14 days. Cotton canopy shows severe moisture deficit and possible pest pressure on the north parcel.',
    action: 'Dispatch field officer & trigger irrigation review',
    time: '2h ago',
  },
  {
    id: 'A2',
    plotId: 'CP-018',
    risk: 'moderate',
    title: 'Declining vegetation index',
    description: 'NDVI trending down from 0.62 to 0.48. Sentinel-2 revisit confirms reduced canopy vigour consistent with early water stress.',
    action: 'Schedule supplementary irrigation within 5 days',
    time: '5h ago',
  },
  {
    id: 'A3',
    plotId: 'CP-025',
    risk: 'moderate',
    title: 'Moderate rainfall stress',
    description: 'CHIRPS 10-day rainfall at 19mm against a 35mm baseline. Soil moisture index below threshold for current growth stage.',
    action: 'Issue advisory to farmer and review loan covenants',
    time: '8h ago',
  },
  {
    id: 'A4',
    plotId: 'CP-041',
    risk: 'healthy',
    title: 'Healthy crop progress',
    description: 'NDVI steady at 0.74. Wheat crop on track; no anomalies detected in latest Sentinel-2 pass.',
    action: 'No action required — continue routine monitoring',
    time: '1d ago',
  },
];

// Recent monitoring activity
export const RECENT_ACTIVITY = [
  { plotId: 'CP-001', crop: 'Wheat',      monitored: '2025-12-08', ndvi: 0.72, risk: 'healthy',  satellite: 'S2-B' },
  { plotId: 'CP-003', crop: 'Cotton',     monitored: '2025-12-08', ndvi: 0.28, risk: 'critical', satellite: 'S2-B' },
  { plotId: 'CP-005', crop: 'Sugarcane',  monitored: '2025-12-07', ndvi: 0.49, risk: 'moderate', satellite: 'S2-A' },
  { plotId: 'CP-008', crop: 'Rice',       monitored: '2025-12-07', ndvi: 0.66, risk: 'healthy',  satellite: 'S2-B' },
  { plotId: 'CP-009', crop: 'Cotton',     monitored: '2025-12-06', ndvi: 0.31, risk: 'critical', satellite: 'S2-A' },
  { plotId: 'CP-011', crop: 'Soybean',    monitored: '2025-12-06', ndvi: 0.47, risk: 'moderate', satellite: 'S2-B' },
  { plotId: 'CP-012', crop: 'Wheat',      monitored: '2025-12-05', ndvi: 0.71, risk: 'healthy',  satellite: 'S2-A' },
];

// Satellite pass schedule for header status
export const SATELLITE_STATUS = {
  lastPass: '2025-12-08 05:42 IST',
  nextPass: '2025-12-10 05:32 IST',
  sensor: 'Sentinel-2 MSI',
  resolution: '10 m',
  coverage: '98.2%',
};

// Monitoring period options
export const PERIODS = ['Last 7 days', 'Last 14 days', 'Last 30 days', 'This quarter'];

// Notifications
export const NOTIFICATIONS = [
  { id: 'N1', text: 'Critical alert raised on Plot CP-003', time: '2h ago', tone: 'critical', unread: true },
  { id: 'N2', text: 'Sentinel-2B pass completed — 12 plots refreshed', time: '3h ago', tone: 'info', unread: true },
  { id: 'N3', text: 'NDVI decline on Plot CP-018', time: '5h ago', tone: 'moderate', unread: true },
  { id: 'N4', text: 'Monthly portfolio report ready', time: '1d ago', tone: 'info', unread: false },
];

// Sidebar navigation
export const NAV_ITEMS = [
  { id: 'dashboard',     label: 'Dashboard',              icon: 'LayoutDashboard' },
  { id: 'assessment',    label: 'Pre-Loan Assessment',    icon: 'ClipboardCheck' },
  { id: 'prediction',    label: 'Prediction',             icon: 'TrendingUp' },
  { id: 'monitoring',    label: 'Monitoring',             icon: 'Satellite' },
  { id: 'suitability',   label: 'Crop Suitability',       icon: 'Sprout' },
  { id: 'alerts',        label: 'Recommendations & Alerts', icon: 'BellRing' },
  { id: 'insurers',      label: 'Insurers',               icon: 'Shield' },
  { id: 'recovery',      label: 'Recovery',               icon: 'LifeBuoy' },
  { id: 'reports',       label: 'Reports',                icon: 'FileText' },
  { id: 'settings',      label: 'Settings',               icon: 'Settings' },
];
