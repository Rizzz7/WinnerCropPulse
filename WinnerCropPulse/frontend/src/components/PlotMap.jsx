import { useRef, useState } from 'react';
import { MapContainer, ImageOverlay, Polygon, Tooltip, Marker, useMap } from 'react-leaflet';
import { CRS, latLngBounds, divIcon } from 'leaflet';
import { RISKS, SCENE } from '../data/plots';

const ALL = [[0, 0], [SCENE.h, SCENE.w]];
const fill = (p, layer) => {
  if (layer === 'NDVI') return `hsl(${Math.round(p.satellite.ndvi * 150)},75%,42%)`;
  if (layer === 'Soil Moisture') return `hsl(205,70%,${80 - p.satellite.moisture * 1.4}%)`;
  return RISKS[p.risk];
};
function Controls({ home, box }) {
  const map = useMap();
  const full = () => (document.fullscreenElement ? document.exitFullscreen() : box.current.requestFullscreen?.());
  return (<div className="mapbtns"><button onClick={() => map.fitBounds(home)}>Reset</button><button onClick={full}>Fullscreen</button></div>);
}

export default function PlotMap({ plots, selected, onSelect, preview }) {
  const [layer, setLayer] = useState('Satellite');
  const box = useRef(null);
  if (!plots.length) return null;
  const home = preview ? latLngBounds(plots[0].coords).pad(0.5) : ALL;
  const current = plots.find((p) => p.id === selected);
  const w = current || plots[0];
  const style = (p) => ({ color: p.id === selected ? '#fff27a' : '#fff', weight: p.id === selected ? 4 : 1.2, fillColor: fill(p, layer), fillOpacity: layer === 'Satellite' ? 0.2 : 0.7 });
  return (
    <div ref={box} className={`plotmap ${preview ? 'preview' : ''}`}>
      <MapContainer key={preview ? selected : 'main'} crs={CRS.Simple} bounds={home} maxBounds={ALL} minZoom={-1} maxZoom={3} zoomSnap={0.25} attributionControl={false}>
        <ImageOverlay url="/field.jpg" bounds={ALL} />
        {plots.map((p) => (
          <Polygon key={p.id} positions={p.coords} pathOptions={style(p)}
            eventHandlers={{ click: () => onSelect?.(p), mouseover: (e) => e.target.setStyle({ weight: 4 }), mouseout: (e) => e.target.setStyle(style(p)) }}>
            <Tooltip sticky><b>{p.id}, {p.name}</b><br />Health {p.health}% (demo)<br />{p.risk}</Tooltip>
          </Polygon>
        ))}
        {!preview && plots.map((p) => (
          <Marker key={p.id} interactive={false} position={latLngBounds(p.coords).getCenter()}
            icon={divIcon({ className: 'flabel', iconSize: [90, 30], html: `<b style="color:${RISKS[p.risk]}">${p.health}%</b>${p.name}` })} />
        ))}
        {!preview && <Controls home={home} box={box} />}
      </MapContainer>
      {!preview && (<>
        <div className="weather">Demo weather: {w.satellite.temperature} °C · Wind {w.wind} km/h · Humidity {w.humidity}%</div>
        <div className="layers">{['Satellite', 'NDVI', 'Soil Moisture'].map((l) => <button key={l} className={l === layer ? 'on' : ''} onClick={() => setLayer(l)}>{l}</button>)}</div>
        <div className="legend">{['Healthy', 'Moderate', 'Stressed', 'Critical'].map((k) => <span key={k}><em style={{ background: RISKS[k] }} />{k}</span>)}<span>Illustrative landscape, demo overlays</span></div>
      </>)}
    </div>
  );
}
