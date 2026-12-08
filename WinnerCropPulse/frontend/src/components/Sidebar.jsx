import {
  LayoutDashboard, ClipboardCheck, TrendingUp, Satellite, Sprout,
  BellRing, Shield, LifeBuoy, FileText, Settings, X,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/sampleData';
import './Sidebar.css';

const ICON_MAP = {
  LayoutDashboard, ClipboardCheck, TrendingUp, Satellite, Sprout,
  BellRing, Shield, LifeBuoy, FileText, Settings,
};

export default function Sidebar({ activeNav, setActiveNav, portal, setPortal, open, onClose }) {
  return (
    <>
      {open && <div className="sb-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'is-open' : ''}`}>
        <div className="sb-brand">
          <div className="sb-logo">
            <Satellite size={18} strokeWidth={2} />
          </div>
          <div className="sb-brand-text">
            <span className="sb-name">CropPulse</span>
            <span className="sb-tag">Agri Credit Intelligence</span>
          </div>
          <button className="sb-close" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        {/* Portal switch */}
        <div className="portal-switch" role="tablist" aria-label="Portal">
          <button
            role="tab"
            aria-selected={portal === 'bank'}
            className={`portal-tab ${portal === 'bank' ? 'active' : ''}`}
            onClick={() => setPortal('bank')}
          >
            Bank Portal
          </button>
          <button
            role="tab"
            aria-selected={portal === 'farmer'}
            className={`portal-tab ${portal === 'farmer' ? 'active' : ''}`}
            onClick={() => setPortal('farmer')}
          >
            Farmer Portal
          </button>
        </div>

        <nav className="sb-nav">
          <p className="sb-nav-label">Main</p>
          {NAV_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon] || LayoutDashboard;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                className={`sb-item ${isActive ? 'active' : ''}`}
                onClick={() => setActiveNav(item.id)}
              >
                <Icon size={17} strokeWidth={2} />
                <span>{item.label}</span>
                {item.id === 'alerts' && <span className="sb-badge">4</span>}
              </button>
            );
          })}
        </nav>

        <div className="sb-footer">
          <div className="sb-sat-card">
            <div className="sb-sat-row">
              <span className="sb-sat-dot" />
              <span className="sb-sat-label">Satellite link</span>
            </div>
            <p className="sb-sat-value">Sentinel-2 · Online</p>
            <p className="sb-sat-coord mono">30.7333° N · 76.7660° E</p>
          </div>
        </div>
      </aside>
    </>
  );
}
