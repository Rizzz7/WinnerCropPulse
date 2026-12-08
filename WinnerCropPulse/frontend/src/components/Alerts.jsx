import { useState } from 'react';
import { recommend } from '../data/insights';

const level = (r) => (r === 'Critical' ? 'Critical' : r === 'Healthy' ? 'Informational' : 'Moderate');

export default function Alerts({ data: { plots, farmers }, onSelect }) {
  const [filter, setFilter] = useState('All');
  const order = ['Critical', 'Moderate', 'Informational'];
  const list = [...plots].sort((a, b) => order.indexOf(level(a.risk)) - order.indexOf(level(b.risk)));
  return (
    <section id="alerts" className="card pad intel">
      <h3>Alerts</h3>
      <div className="bar">{['All', ...order].map((f) => <button key={f} className={`btn ${f === filter ? '' : 'off'}`} onClick={() => setFilter(f)}>{f} ({list.filter((p) => f === 'All' || level(p.risk) === f).length})</button>)}<span className="demo">Demonstration alerts, not live</span></div>
      {list.filter((p) => filter === 'All' || level(p.risk) === filter).map((p) => {
        const farmer = farmers.find((f) => f.id === p.farmerId);
        const r = recommend(p, farmer)[0];
        return (
          <div className={`rec ${level(p.risk)}`} key={p.id}>
            <b>{level(p.risk)}<br />{p.id} · {farmer.name}</b>
            <div><p>{p.satellite.observed}: {r.reason}.</p><p><strong>{r.action}.</strong></p></div>
            <button className="btn" onClick={() => onSelect(p)}>View Details</button>
          </div>
        );
      })}
    </section>
  );
}
