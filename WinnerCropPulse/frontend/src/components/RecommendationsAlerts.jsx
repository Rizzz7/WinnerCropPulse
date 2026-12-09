import { useState } from 'react';
import {
  AlertOctagon, AlertTriangle, CheckCircle2, ChevronRight, ArrowUpRight,
} from 'lucide-react';
import { ALERTS } from '../data/sampleData';
import './RecommendationsAlerts.css';

const ICON = {
  critical: AlertOctagon,
  moderate: AlertTriangle,
  healthy: CheckCircle2,
};

export default function RecommendationsAlerts({ onSelectPlot }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="alerts-section">
      <div className="alerts-head">
        <div>
          <h3 className="alerts-title">Recommendations &amp; Alerts</h3>
          <p className="alerts-sub">Risk-triggered advisories across monitored plots</p>
        </div>
        <button className="alerts-all">
          All alerts
          <ArrowUpRight size={13} />
        </button>
      </div>

      <div className="alerts-list">
        {ALERTS.map((alert) => {
          const Icon = ICON[alert.risk] || AlertTriangle;
          const isOpen = expanded === alert.id;
          return (
            <div
              key={alert.id}
              className={`alert-item ${alert.risk} ${isOpen ? 'open' : ''}`}
              onClick={() => setExpanded(isOpen ? null : alert.id)}
            >
              <div className="alert-item-top">
                <span className={`alert-icon ${alert.risk}`}>
                  <Icon size={15} />
                </span>
                <div className="alert-body">
                  <div className="alert-title-row">
                    <span className="alert-title">{alert.title}</span>
                    <span className={`alert-tag ${alert.risk}`}>{alert.risk === 'healthy' ? 'Healthy' : alert.risk === 'moderate' ? 'Moderate' : 'Critical'}</span>
                  </div>
                  <div className="alert-meta">
                    <span className="alert-plot mono">{alert.plotId}</span>
                    <span className="alert-dot-sep" />
                    <span className="alert-time">{alert.time}</span>
                  </div>
                </div>
                <ChevronRight size={15} className={`alert-chev ${isOpen ? 'rot' : ''}`} />
              </div>

              {isOpen && (
                <div className="alert-detail">
                  <p className="alert-desc">{alert.description}</p>
                  <div className="alert-action-box">
                    <span className="alert-action-k">Suggested action</span>
                    <span className="alert-action-v">{alert.action}</span>
                  </div>
                  <button
                    className="alert-view"
                    onClick={(e) => { e.stopPropagation(); onSelectPlot?.({ id: alert.plotId }); }}
                  >
                    View plot details
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
