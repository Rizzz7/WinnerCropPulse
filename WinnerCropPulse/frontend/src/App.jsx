import { lazy, Suspense, useState, useEffect } from 'react';
import {
  Satellite, Landmark, Sprout, Home, MapPin, LineChart, Handshake, Search, Bell,
  Leaf, TriangleAlert, CircleAlert, CircleCheck, Layers, CloudRain, ArrowRight,
} from 'lucide-react';
import PlotMap from './components/PlotMap';
import PlotDetails from './pages/PlotDetails';
import { getData } from './data/plots';
import CropIntelligence from './components/CropIntelligence';
import { enrich } from './data/insights';
import Alerts from './components/Alerts';
import './App.css';

const Buckets = lazy(() => import('./pages/Buckets'));

const NAV = [['Dashboard', Home], ['Pre-Loan Assessment', MapPin], ['Prediction', Satellite],
  ['Monitoring', LineChart], ['Recovery', Handshake], ['Buckets', Layers]];

const STATS = [
  ['Total Plots', 248, '↑ 5% vs last month', MapPin, '#14805a'],
  ['Healthy Plots', 176, '71% of total plots', Leaf, '#2e9e3f'],
  ['Moderate Risk', 49, '20% of portfolio', TriangleAlert, '#f59e0b'],
  ['Critical', 23, '9% of portfolio', CircleAlert, '#e5383b'],
];

const COLORS = { Healthy: '#35b535', Moderate: '#ffa514', Critical: '#ee2f2f', Stressed: '#ee7424' };

const INFO = {
  Stressed: ['Clear vegetation stress. Review soon.', '0.38 (Weak)', '19%', 'Below normal'],
  Healthy: ['Vegetation indicators are within expected range.', '0.72 (Good)', '68%', 'Normal'],
  Moderate: ['Some vegetation stress. Keep watching.', '0.49 (Fair)', '44%', 'Below normal'],
  Critical: ['Severe stress. A field visit is advised.', '0.28 (Poor)', '21%', 'Deficit'],
};

export default function App() {
  const [portal, setPortal] = useState('Bank');
  const [page, setPage] = useState('Dashboard');
  const [risk, setRisk] = useState('Healthy');
  const [path, setPath] = useState(window.location.pathname);
  const [data, setData] = useState({ farmers: [], plots: [] });
  const [selected, setSelected] = useState(null);
  const match = path.match(/^\/farmer\/([^/]+)\/plot\/([^/]+)\/?$/);
  const routePage = path === '/buckets' ? 'Buckets' : path === '/track-new' ? 'Track New' : page;

  useEffect(() => { getData().then((d) => setData({ ...d, plots: d.plots.map(enrich) })); }, []);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const go = (to) => {
    window.history.pushState(null, '', to);
    setPath(to);
    window.scrollTo(0, 0);
  };
  const openPlot = (p) => {
    setSelected(p.id);
    setRisk(p.risk);
    go(`/farmer/${p.farmerId}/plot/${p.id}`);
  };
  const [text, ndvi, soil, rain] = INFO[risk];

  return (
    <div className="app">
      <aside className="side">
        <div className="brand"><Satellite size={42} /><div><b>CropPulse</b><small>Agricultural Intelligence</small></div></div>
        <p>PORTAL</p>
        <div className="portal">
          {[['Bank', Landmark], ['Farmer', Sprout]].map(([name, Icon]) => (
            <button key={name} className={portal === name ? 'on' : ''} onClick={() => setPortal(name)}><Icon size={18} />{name}</button>
          ))}
        </div>
        <p>MAIN MENU</p>
        {NAV.map(([name, Icon]) => (
          <button key={name} className={`nav ${routePage === name ? 'on' : ''}`} onClick={() => { setPage(name); go(name === 'Buckets' ? '/buckets' : '/'); }}><Icon size={19} />{name}</button>
        ))}
        <div className="box push">● Satellite Monitoring<small>System Online</small></div>
        <div className="box">{portal} {portal === 'Bank' ? 'Analyst' : 'User'}<small>{portal} Portal</small></div>
      </aside>

      <main>
        <header>
          <div>
            <small>CropPulse › {match ? 'Farmer & Land Details' : routePage}</small>
            <h1>{match ? 'Farmer & Land Details' : routePage === 'Dashboard' ? 'Agricultural Portfolio Overview' : routePage}</h1>
            <span>{routePage === 'Buckets' ? 'Crop health at a glance, across your tracked plots.' : 'Satellite insights for healthier crops and smarter decisions.'}</span>
          </div>
          <div className="tools"><span className="live">● Demo Satellite Data</span><Search /><button className="bell" aria-label="Show alerts" onClick={() => { go('/'); setPage('Dashboard'); setTimeout(() => document.getElementById('alerts')?.scrollIntoView(), 50); }}><Bell /><sup>{data.plots.filter((p) => p.risk !== 'Healthy').length}</sup></button><b className="avatar">{portal === 'Bank' ? 'BA' : 'FA'}</b></div>
        </header>

        {match ? (
          data.plots.length > 0 && <PlotDetails data={data} farmerId={match[1]} plotId={match[2]} go={go} />
        ) : routePage === 'Buckets' ? (
          <Suspense fallback={<section className="card pad" role="status" aria-live="polite">Loading Buckets…</section>}>
            <Buckets plots={data.plots} onTrackNew={() => { setPage('Track New'); go('/track-new'); }} />
          </Suspense>
        ) : routePage !== 'Dashboard' ? <section className="card pad">This page is not built yet.</section> : (
          <>
            <div className="stats">
              {STATS.map(([label, value, note, Icon, color]) => (
                <div className="card stat" key={label} style={{ '--c': color }}>
                  <i><Icon size={28} /></i>
                  <div>{label}<strong>{value}</strong><small>{note}</small></div>
                  <svg viewBox="0 0 80 40"><polyline points="0,38 12,28 24,31 36,18 48,22 60,10 70,15 80,2" /></svg>
                </div>
              ))}
            </div>

            <div className="grid">
              <section className="card">
                <div className="head"><Satellite /><div><b>Satellite Plot Intelligence</b><small>Crop health across your agricultural portfolio</small></div>
                  <select defaultValue="30"><option value="7">Last 7 Days</option><option value="30">Last 30 Days</option></select></div>
                <div>
                  <PlotMap plots={data.plots} selected={selected} onSelect={openPlot} />
                </div>
              </section>

              <section className="risk">
                <img className="dish" src="/dish.jpg" alt="" />
                <h3>Crop Risk Classification</h3>
                <div className="tabs">{Object.keys(INFO).map((k) => <button key={k} className={risk === k ? 'on' : ''} onClick={() => setRisk(k)}>{k}</button>)}</div>
                <div className="state"><i style={{ borderColor: COLORS[risk] }}><Leaf size={44} /></i><div><h2>{risk}</h2>{text}</div></div>
                <b>Key Insights</b>
                {[`NDVI: ${ndvi}`, `Soil Moisture: ${soil}`, `Rainfall Forecast: ${rain}`].map((t) => <div className="line" key={t}><CircleCheck size={17} />{t}</div>)}
                <button className="details" onClick={() => { const p = data.plots.find((x) => x.id === selected && x.risk === risk) || data.plots.find((x) => x.risk === risk); if (p) openPlot(p); }}>View Details <ArrowRight size={16} /></button>
              </section>

              <CropIntelligence data={data} onSelect={openPlot} />

              <Alerts data={data} onSelect={openPlot} />
            </div>
          </>
        )}
        <footer><span>CropPulse © 2026 | Satellite-Powered Agricultural Intelligence</span><span>Built for Banks and Farmers</span></footer>
      </main>
    </div>
  );
}
