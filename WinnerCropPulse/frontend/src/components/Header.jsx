import { useState, useRef, useEffect } from 'react';
import {
  Menu, Bell, ChevronDown, Search, Satellite, Check,
} from 'lucide-react';
import { PERIODS, NOTIFICATIONS, SATELLITE_STATUS } from '../data/sampleData';
import './Header.css';

export default function Header({ portal, period, setPeriod, onMenuClick }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [periodOpen, setPeriodOpen] = useState(false);
  const notifRef = useRef(null);
  const periodRef = useRef(null);
  const unread = NOTIFICATIONS.filter((n) => n.unread).length;

  useEffect(() => {
    function onClick(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (periodRef.current && !periodRef.current.contains(e.target)) setPeriodOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <header className="header">
      <div className="h-left">
        <button className="h-menu" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <div className="h-titles">
          <div className="h-breadcrumb">
            <span className="h-crumb">CropPulse</span>
            <span className="h-crumb-sep">/</span>
            <span className="h-crumb dim">{portal === 'bank' ? 'Bank Portal' : 'Farmer Portal'}</span>
            <span className="h-crumb-sep">/</span>
            <span className="h-crumb active">Dashboard</span>
          </div>
          <h1 className="h-title">Dashboard</h1>
        </div>
      </div>

      <div className="h-right">
        {/* Search (desktop) */}
        <div className="h-search">
          <Search size={15} />
          <input placeholder="Search plots, farmers, alerts…" />
          <kbd>⌘K</kbd>
        </div>

        {/* Monitoring period */}
        <div className="h-dropdown" ref={periodRef}>
          <button className="h-dd-btn" onClick={() => setPeriodOpen((o) => !o)}>
            <span className="h-dd-label">Period</span>
            <span className="h-dd-value">{period}</span>
            <ChevronDown size={14} className={periodOpen ? 'rot' : ''} />
          </button>
          {periodOpen && (
            <div className="h-dd-menu">
              <p className="h-dd-head">Monitoring period</p>
              {PERIODS.map((p) => (
                <button
                  key={p}
                  className={`h-dd-item ${p === period ? 'sel' : ''}`}
                  onClick={() => { setPeriod(p); setPeriodOpen(false); }}
                >
                  {p}
                  {p === period && <Check size={14} />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Satellite status */}
        <div className="h-satstat" title={`Last pass ${SATELLITE_STATUS.lastPass}`}>
          <Satellite size={15} />
          <div className="h-satstat-text">
            <span className="h-satstat-label">Satellite</span>
            <span className="h-satstat-value">S-2 · {SATELLITE_STATUS.coverage} cov.</span>
          </div>
          <span className="h-satstat-dot" />
        </div>

        {/* Notifications */}
        <div className="h-dropdown" ref={notifRef}>
          <button className="h-icon-btn" onClick={() => setNotifOpen((o) => !o)} aria-label="Notifications">
            <Bell size={18} />
            {unread > 0 && <span className="h-notif-dot">{unread}</span>}
          </button>
          {notifOpen && (
            <div className="h-dd-menu notif-menu">
              <div className="h-dd-headrow">
                <p className="h-dd-head" style={{ margin: 0 }}>Notifications</p>
                <span className="h-dd-sub">{unread} unread</span>
              </div>
              {NOTIFICATIONS.map((n) => (
                <div key={n.id} className={`notif-item ${n.unread ? 'unread' : ''}`}>
                  <span className={`notif-dot ${n.tone}`} />
                  <div className="notif-body">
                    <p className="notif-text">{n.text}</p>
                    <span className="notif-time">{n.time}</span>
                  </div>
                </div>
              ))}
              <button className="notif-all">View all notifications</button>
            </div>
          )}
        </div>

        {/* Profile */}
        <button className="h-profile">
          <div className="h-avatar">AR</div>
          <div className="h-profile-text">
            <span className="h-profile-name">Aditya Rao</span>
            <span className="h-profile-role">{portal === 'bank' ? 'Credit Analyst' : 'Plot Owner'}</span>
          </div>
          <ChevronDown size={14} className="h-profile-chev" />
        </button>
      </div>
    </header>
  );
}
