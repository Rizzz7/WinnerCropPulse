import Bars from './Bars';
import { avg, sum, recommend, loan, inr } from '../data/insights';

export default function CropIntelligence({ data: { plots, farmers }, onSelect }) {
  if (!plots.length) return null;
  const count = (r) => plots.filter((p) => p.risk === r).length;
  const counts = `${count('Healthy')} / ${count('Moderate') + count('Stressed')} / ${count('Critical')}`;
  const health = Math.round(avg(plots.map((p) => p.health)));
  const diff = health - Math.round(avg(plots.map((p) => p.previousHealth)));
  const daily = plots[0].daily.map((_, d) => +avg(plots.map((p) => p.daily[d])).toFixed(1));
  const mean = (k) => Math.round(avg(plots.map((p) => p[k])));
  const farmerOf = (p) => farmers.find((f) => f.id === p.farmerId);
  const harvests = plots.map((p) => p.crop.harvest).sort();
  const recs = plots.filter((p) => p.risk !== 'Healthy').sort((a, b) => b.assessment.score - a.assessment.score);
  const blocks = [
    ['Crop health overview', [['Average NDVI', avg(plots.map((p) => p.satellite.ndvi)).toFixed(2)], ['Crop health', `${health}%`], ['Healthy / Moderate / Critical', counts], ['vs previous month', `${diff > 0 ? '+' : ''}${diff} pts`]]],
    ['CHIRPS rainfall (demo)', [['Average total, 30 days', `${mean('rain30')} mm`], ['Last 7 days', `${mean('rain7')} mm`], ['Deviation from normal', `${mean('deviation')}%`]]],
    ['Field metrics', [['Monitored area', `${sum(plots.map((p) => p.land.acres)).toFixed(1)} acres`], ['Plots', plots.length], ['Soil moisture', `${Math.round(avg(plots.map((p) => p.satellite.moisture)))}%`], ['Growth stages', [...new Set(plots.map((p) => p.crop.stage))].join(', ')], ['Earliest harvest', harvests[0]]]],
    ['Loan and repayment', [['Portfolio', inr(sum(farmers.map((f) => f.amount)))], ['Outstanding', inr(sum(farmers.map((f) => loan(f).outstanding)))], ['Active / other', `${farmers.filter((f) => f.status === 'Active').length} / ${farmers.filter((f) => f.status !== 'Active').length}`], ['Plots H / M / C', counts]]],
  ];
  return (
    <>
    <section className="card pad intel">
      <h3>Crop Intelligence</h3>
      <span className="demo">Calculated from demonstration data for {plots.length} plots</span>
      <div className="cols">
        {blocks.map(([title, rows], i) => (
          <div className="tile" key={title}><h4>{title}</h4>
            <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            {i === 1 && <Bars values={daily} label="Daily average, last 30 days (mm)" />}
          </div>
        ))}
      </div>
      </section>
    <section className="card pad intel">
      <h3>Calculated Recommendations</h3>
      <span className="demo">Rules applied to demonstration values</span>
      {recs.map((p) => (
        <div className={`rec ${p.risk}`} key={p.id}>
          <b>{p.id} · {p.risk}<br />{farmerOf(p).name}</b>
          <div>{recommend(p, farmerOf(p)).map((r) => <p key={r.action}>{r.reason}. <strong>{r.action}.</strong></p>)}</div>
          <button className="btn" onClick={() => onSelect(p)}>View Details</button>
        </div>
      ))}
    </section>
    </>
  );
}
