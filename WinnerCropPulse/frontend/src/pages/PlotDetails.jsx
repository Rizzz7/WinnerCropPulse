import PlotMap from '../components/PlotMap';
import Metrics from '../components/Metrics';
import { RISKS } from '../data/plots';
import { loan, inr } from '../data/insights';

function Card({ title, rows = [], wide, children }) {
  return (
    <section className={`card pad ${wide ? 'wide' : ''}`}>
      <h3>{title}</h3>
      {children}
      <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </section>
  );
}
export default function PlotDetails({ data, farmerId, plotId, go }) {
  const p = data.plots.find((x) => x.id === plotId && x.farmerId === farmerId);
  const f = data.farmers.find((x) => x.id === farmerId);
  const back = <button className="btn" onClick={() => go('/')}>← Back to Dashboard</button>;
  if (!p || !f) return <section className="card pad">{back}<p>Plot not found.</p></section>;
  const { land, crop: c, satellite: s, assessment: a } = p;
  const l = loan(f);
  const others = data.plots.filter((x) => x.farmerId === farmerId && x.id !== plotId);
  const sign = (n) => (n > 0 ? `+${n}` : n);

  return (
    <div>
      <div className="bar">{back}<span className="badge" style={{ background: RISKS[p.risk] }}>{p.id} · {p.name}: {p.risk}</span>
        {others.map((x) => <button className="btn" key={x.id} onClick={() => go(`/farmer/${farmerId}/plot/${x.id}`)}>Also owns {x.id}</button>)}
        <span className="demo">All values are demonstration data; none are measured</span></div>
      <div className="cols">
        <Card title="Farmer profile" rows={[['Farmer ID', f.id], ['Phone', f.phone], ['Email', f.email], ['Village', f.village], ['District', f.district], ['Bank', f.bank], ['Loan reference', f.loanRef], ['Loan amount', inr(f.amount)], ['Outstanding', inr(l.outstanding)], ['Repayment', f.status]]}>
          <div className="who"><span className="initials">{f.name.split(' ').map((w) => w[0]).join('')}</span><b>{f.name}</b></div>
        </Card>
        <Card title="Land and plot" rows={[['Plot ID', p.id], ['Area', `${land.acres} ac (${(land.acres * 0.4047).toFixed(2)} ha)`], ['Location', `${f.village} (approx.)`], ['Lat, long', `${land.lat}, ${land.lng}`], ['Soil type', land.soil], ['Soil moisture', `${s.moisture}%`], ['Irrigation', land.irrigation], ['Ownership', land.ownership]]}>
          <PlotMap plots={[p]} selected={p.id} preview />
        </Card>
        <Card title="Crop information" rows={[['Crop', c.name], ['Variety', c.variety], ['Sown', c.sown], ['Expected harvest', c.harvest], ['Growth stage', c.stage], ['Previous crops', c.previous], ['Alternatives (demo)', c.alternatives]]} />
        <Metrics key={p.id} p={p} />
        <Card title="Crop risk assessment" rows={[['Category', p.risk], ['Risk score (demo)', `${a.score} / 100`]]}>
          <meter min="0" max="100" low="35" high="70" optimum="0" value={a.score} />
          <h4>Risk factors</h4><ul>{a.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
          <p>Change over time: NDVI {a.trend.join(' → ')}</p>
        </Card>
        <Card title="Loan and repayment" rows={[['Original amount', inr(f.amount)], ['Outstanding', inr(l.outstanding)], ['EMI', inr(l.emi)], ['Previous payments', inr(l.paid)], ['Next repayment', l.next], ['Status', f.status], ['Crop risk for bank', p.risk]]} />
      </div>
    </div>
  );
}
