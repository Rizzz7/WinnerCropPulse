import { Satellite, Radio } from 'lucide-react';
import './WelcomeSection.css';

export default function WelcomeSection({ portal }) {
  return (
    <section className="welcome">
      <div className="welcome-orbit" aria-hidden="true">
        <div className="orbit-ring r1" />
        <div className="orbit-ring r2" />
        <div className="orbit-sat">
          <Satellite size={16} />
        </div>
        <div className="orbit-core">
          <Radio size={20} />
        </div>
      </div>

      <div className="welcome-text">
        <span className="welcome-eyebrow">
          <span className="welcome-eyebrow-dot" />
          {portal === 'bank' ? 'Bank Portal · Credit Intelligence' : 'Farmer Portal · Plot Monitoring'}
        </span>
        <h2 className="welcome-title">Smarter Insights. Safer Loans. Stronger Farms.</h2>
        <p className="welcome-sub">
          Satellite-powered agricultural intelligence for better credit decisions.
        </p>
        <div className="welcome-meta">
          <span className="welcome-meta-item">
            <span className="welcome-meta-k">Region</span>
            <span className="welcome-meta-v mono">Punjab, IN</span>
          </span>
          <span className="welcome-meta-sep" />
          <span className="welcome-meta-item">
            <span className="welcome-meta-k">Imagery</span>
            <span className="welcome-meta-v">Sentinel-2 · 10m</span>
          </span>
          <span className="welcome-meta-sep" />
          <span className="welcome-meta-item">
            <span className="welcome-meta-k">Rainfall</span>
            <span className="welcome-meta-v">CHIRPS</span>
          </span>
        </div>
      </div>

      <div className="welcome-scan">
        <div className="welcome-scan-line" />
        <span className="welcome-scan-label mono">SCANNING · NDVI</span>
      </div>
    </section>
  );
}
