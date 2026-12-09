import {
  X, MapPin, Sprout, Ruler, Gauge, CloudRain, User, CalendarDays, FileText,
} from 'lucide-react';
import { RISK } from '../data/sampleData';
import './PlotDetailPanel.css';

export default function PlotDetailPanel({ plot, onClose }) {
  if (!plot) return null;
  const risk = RISK[plot.risk];

  return (
    <div className="plot-panel">
      <div className="plot-panel-head">
        <div className="plot-panel-head-left">
          <span className="plot-panel-id mono">{plot.id}</span>
          <span className={`plot-panel-risk ${plot.risk}`}>{risk.label}</span>
        </div>
        <button className="plot-panel-close" onClick={onClose} aria-label="Close panel">
          <X size={16} />
        </button>
      </div>

      <div className="plot-panel-ndvi">
        <div className="plot-panel-ndvi-bar">
          <div className="plot-panel-ndvi-fill" style={{ width: `${Math.round(plot.ndvi * 100)}%`, background: risk.color }} />
        </div>
        <div className="plot-panel-ndvi-meta">
          <div>
            <span className="plot-panel-ndvi-label">NDVI</span>
            <span className="plot-panel-ndvi-value mono">{plot.ndvi.toFixed(2)}</span>
          </div>
          <span className="plot-panel-ndvi-range mono">0.00 — 1.00</span>
        </div>
      </div>

      <div className="plot-panel-grid">
        <div className="plot-panel-field">
          <span className="plot-panel-field-k"><Sprout size={13} /> Crop</span>
          <span className="plot-panel-field-v">{plot.crop}</span>
        </div>
        <div className="plot-panel-field">
          <span className="plot-panel-field-k"><Ruler size={13} /> Area</span>
          <span className="plot-panel-field-v">{plot.area} hectares</span>
        </div>
        <div className="plot-panel-field">
          <span className="plot-panel-field-k"><Gauge size={13} /> NDVI</span>
          <span className="plot-panel-field-v mono">{plot.ndvi.toFixed(2)}</span>
        </div>
        <div className="plot-panel-field">
          <span className="plot-panel-field-k"><CloudRain size={13} /> Rainfall</span>
          <span className="plot-panel-field-v">{plot.rainfall} mm</span>
        </div>
        <div className="plot-panel-field full">
          <span className="plot-panel-field-k"><MapPin size={13} /> Location</span>
          <span className="plot-panel-field-v mono">{plot.location}</span>
        </div>
        <div className="plot-panel-field full">
          <span className="plot-panel-field-k"><User size={13} /> Farmer / Borrower</span>
          <span className="plot-panel-field-v">{plot.farmer}</span>
        </div>
        <div className="plot-panel-field">
          <span className="plot-panel-field-k"><CalendarDays size={13} /> Sown on</span>
          <span className="plot-panel-field-v">{plot.sownOn}</span>
        </div>
        <div className="plot-panel-field">
          <span className="plot-panel-field-k"><FileText size={13} /> Loan status</span>
          <span className="plot-panel-field-v">{plot.loanStatus}</span>
        </div>
      </div>

      <div className="plot-panel-actions">
        <button className="plot-panel-btn primary">View full report</button>
        <button className="plot-panel-btn">Zoom to plot</button>
      </div>

      <p className="plot-panel-foot">Demonstration data — illustrative values.</p>
    </div>
  );
}
