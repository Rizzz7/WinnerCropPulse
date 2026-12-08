import { ArrowUpRight, CloudSun, Leaf, TriangleAlert } from 'lucide-react';
import './Buckets.css';

const BUCKETS = [
  {
    key: 'critical',
    label: 'CRITICAL AREAS',
    title: 'Critical areas',
    icon: TriangleAlert,
    matches: (plot) => plot.risk === 'Critical',
    caption: 'Severe crop stress needs priority attention. Review the affected fields and recovery options.',
  },
  {
    key: 'action',
    label: 'ACTION NEEDED',
    title: 'Action needed',
    icon: CloudSun,
    matches: (plot) => plot.risk === 'Moderate' || plot.risk === 'Stressed',
    caption: 'Changing field conditions call for a timely check-in on moisture and vegetation trends.',
  },
  {
    key: 'healthy',
    label: 'STATUS HEALTHY',
    title: 'Status healthy',
    icon: Leaf,
    matches: (plot) => plot.risk === 'Healthy',
    caption: 'Indicators are within their expected range. Keep up routine monitoring.',
  },
];

export default function Buckets({ plots = [], onTrackNew }) {
  return (
    <section className="buckets-page" aria-label="Crop health buckets">
      <div className="buckets-toolbar">
        <p className="buckets-intro">A clear view of where every field stands.</p>
        <button className="buckets-track-button" type="button" onClick={onTrackNew}>
          Track new
          <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>

      <div className="buckets-grid">
        {BUCKETS.map(({ key, label, title, icon: Icon, matches, caption }, index) => {
          const count = plots.filter(matches).length;
          return (
            <article
              className={`bucket-card bucket-card--${key}`}
              key={key}
              aria-labelledby={`bucket-title-${key}`}
              style={{ '--bucket-delay': `${index * 100}ms` }}
            >
              <div className="bucket-card-top">
                <span className="bucket-label">
                  <span className="bucket-status-dot" />
                  {label}
                </span>
                <div className="bucket-count" aria-label={`${count} ${count === 1 ? 'plot' : 'plots'}`}>
                  <strong>{count}</strong>
                  <span>{count === 1 ? 'plot' : 'plots'}</span>
                </div>
              </div>

              <div className="bucket-illustration" aria-hidden="true">
                <span className="bucket-illustration-orbit" />
                <Icon size={64} strokeWidth={1.65} />
                <svg className="bucket-field-lines" viewBox="0 0 160 42" fill="none">
                  <path d="M16 31C44 14 112 14 144 31" />
                  <path d="M32 37C53 24 105 24 128 37" />
                </svg>
              </div>

              <div className="bucket-card-copy">
                <h2 id={`bucket-title-${key}`}>{title}</h2>
                <p>{caption}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
