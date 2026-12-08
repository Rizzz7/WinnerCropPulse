export default function Bars({ values, label }) {
  const max = Math.max(...values, 0.01);
  return (<figure className="bars"><div>{values.map((v, i) => <i key={i} title={String(v)} style={{ height: `${(v / max) * 100}%` }} />)}</div><figcaption>{label}</figcaption></figure>);
}