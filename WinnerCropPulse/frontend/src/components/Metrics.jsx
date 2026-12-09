import { useState } from 'react';
import Bars from './Bars';

export default function Metrics({ p }) {
  const [key, setKey] = useState('ndvi');
  const [days, setDays] = useState(30);
  const s = p.satellite;
  const items = {
    ndvi: ['NDVI', s.ndvi, `${s.health}; ${p.change >= 0 ? '+' : ''}${p.change} vs previous`, 'Greenness of vegetation from red and near-infrared reflectance.', 'Falling values can signal crop stress and lower repayment capacity.'],
    rain: ['CHIRPS rainfall', `${p.rain30} mm`, `7 days ${p.rain7} mm; ${p.deviation}% vs normal`, `Rainfall totals. Forecast (demo): ${s.forecast}.`, 'Shortfalls raise water stress, especially without reliable irrigation.'],
    health: ['Crop health', `${p.health}%`, `${p.risk}; ${p.crop.stage}`, 'A demo estimate of canopy condition, scaled from NDVI.', 'It drives the traffic-light class used to prioritise field checks.'],
    moisture: ['Soil moisture', `${s.moisture}%`, `${p.land.soil}; ${s.temperature} °C`, 'Share of water held in the soil.', 'Below the 25% demo threshold, irrigation should be reviewed.'],
  };
  const [title, value, note, what, why] = items[key];
  const series = p.history[key].slice(-days);
  const diff = +(series[series.length - 1] - series[0]).toFixed(2);
  return (
    <section className="card pad wide">
      <h3>Technical intelligence <span className="demo">Demonstration data</span></h3>
      <div className="cols">
        {Object.entries(items).map(([k, [t, v, n]]) => (
          <button key={k} className={`tile metric ${k === key ? 'on' : ''}`} onClick={() => setKey(k)}><h4>{t}</h4><big>{v}</big><p>{n}</p></button>
        ))}
      </div>
      <div className="bar">{[[7, '7 days'], [30, '30 days'], [90, '3 months']].map(([d, label]) => <button key={d} className={`btn ${d === days ? '' : 'off'}`} onClick={() => setDays(d)}>{label}</button>)}</div>
      <Bars values={series} label={`${title}, daily, last ${days} days (hover a bar for its value)`} />
      <p><b>What it measures:</b> {what}</p>
      <p><b>For this {p.crop.name} plot:</b> {value}. {key === 'rain' ? `Total in selected range: ${series.reduce((a, b) => a + b, 0)} mm.` : `Change over selected range: ${diff}.`} Classified {p.risk}.</p>
      <p><b>Why it matters:</b> {why}</p>
      <p>Humidity {p.humidity}% · Wind {p.wind} km/h · Observation date {s.observed}</p>
    </section>
  );
}
