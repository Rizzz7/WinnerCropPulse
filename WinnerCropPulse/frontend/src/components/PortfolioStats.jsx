import {
  Layers, Leaf, AlertTriangle, AlertOctagon, LifeBuoy,
} from 'lucide-react';
import { STATS } from '../data/sampleData';
import './PortfolioStats.css';

const ICONS = { Layers, Leaf, AlertTriangle, AlertOctagon, LifeBuoy };

export default function PortfolioStats() {
  return (
    <section className="stats">
      {STATS.map((s) => {
        const Icon = ICONS[s.icon] || Layers;
        return (
          <div key={s.id} className={`stat-card tone-${s.tone}`}>
            <div className="stat-icon">
              <Icon size={18} strokeWidth={2} />
            </div>
            <div className="stat-body">
              <span className="stat-label">{s.label}</span>
              <span className="stat-value">{s.value}</span>
              {s.delta && <span className="stat-delta">{s.delta}</span>}
            </div>
            {s.tone !== 'navy' && <span className="stat-bar" />}
          </div>
        );
      })}
    </section>
  );
}
