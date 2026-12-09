import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Polygon, Tooltip, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Crosshair, Satellite, Maximize2, Activity } from 'lucide-react';
import { PLOTS, RISK, MAP_CENTER, MAP_ZOOM, SATELLITE_STATUS } from '../data/sampleData';
import './SatelliteMap.css';

// Esri World Imagery — real satellite tiles
const ESRI_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
const ESRI_ATTR = 'Imagery &copy; Esri, Maxar, Earthstar Geographics, GIS Community';

// Component that tracks map center for coordinate display.
// Uses a ref for the callback so the effect runs only once and
// never triggers an update loop on parent re-renders.
function MapTracker({ onMove }) {
  const map = useMap();
  const cbRef = useRef(onMove);
  cbRef.current = onMove;
  useEffect(() => {
    const handler = () => cbRef.current(map);
    map.on('move', handler);
    map.on('zoom', handler);
    handler();
    return () => {
      map.off('move', handler);
      map.off('zoom', handler);
    };
  }, [map]);
  return null;
}

export default function SatelliteMap({ selectedPlot, onSelectPlot, panelOpen }) {
  const [coords, setCoords] = useState({ lat: MAP_CENTER[0], lng: MAP_CENTER[1] });
  const [zoom, setZoom] = useState(MAP_ZOOM);
  const [scanning, setScanning] = useState(false);
  const mapRef = useRef(null);

  function handleMove(map) {
    const c = map.getCenter();
    setCoords({ lat: c.lat, lng: c.lng });
    setZoom(map.getZoom());
  }

  function recenter() {
    const map = mapRef.current;
    if (map) {
      map.flyTo(MAP_CENTER, MAP_ZOOM, { duration: 0.8 });
    }
  }

  function runScan() {
    setScanning(true);
    setTimeout(() => setScanning(false), 2600);
  }

  return (
    <section className="map-section">
      <div className="map-head">
        <div className="map-head-left">
          <div className="map-head-icon">
            <Satellite size={16} />
          </div>
          <div>
            <h3 className="map-title">Satellite Monitoring Map</h3>
            <p className="map-sub">
              Sentinel-2 imagery · NDVI-classified agricultural plots
              <span className="map-demo-tag">Demonstration data</span>
            </p>
          </div>
        </div>
        <div className="map-head-right">
          <button className={`map-action ${scanning ? 'active' : ''}`} onClick={runScan} disabled={scanning}>
            <Activity size={14} />
            {scanning ? 'Scanning…' : 'Run scan'}
          </button>
          <button className="map-action" onClick={recenter} title="Recenter">
            <Crosshair size={14} />
            Recenter
          </button>
        </div>
      </div>

      <div className="map-wrap">
        <MapContainer
          center={MAP_CENTER}
          zoom={MAP_ZOOM}
          minZoom={12}
          maxZoom={18}
          zoomControl={false}
          className="croppulse-map"
          ref={(instance) => { mapRef.current = instance; }}
        >
          <TileLayer
            url={ESRI_URL}
            attribution={ESRI_ATTR}
            maxZoom={18}
          />
          <ZoomControl position="bottomright" />
          <MapTracker onMove={handleMove} />

          {PLOTS.map((plot) => {
            const risk = RISK[plot.risk];
            const isSelected = selectedPlot?.id === plot.id;
            return (
              <Polygon
                key={plot.id}
                positions={plot.coords}
                pathOptions={{
                  color: risk.color,
                  weight: isSelected ? 3 : 1.5,
                  fillColor: risk.color,
                  fillOpacity: isSelected ? 0.7 : risk.fillOpacity,
                  dashArray: isSelected ? null : '',
                }}
                eventHandlers={{
                  click: () => onSelectPlot(plot),
                }}
              >
                <Tooltip direction="top" sticky className="cp-tooltip">
                  <div className="cp-tooltip-inner">
                    <span className="cp-tooltip-id">{plot.id}</span>
                    <span className="cp-tooltip-crop">{plot.crop} · {plot.area} ha</span>
                    <span className={`cp-tooltip-risk ${plot.risk}`}>{risk.label}</span>
                  </div>
                </Tooltip>
              </Polygon>
            );
          })}
        </MapContainer>

        {/* Scanning overlay */}
        {scanning && (
          <div className="map-scan-overlay" aria-hidden="true">
            <div className="map-scan-line" />
            <div className="map-scan-grid" />
          </div>
        )}

        {/* Coordinate readout */}
        <div className="map-coord mono">
          <span className="map-coord-k">LAT</span>
          <span className="map-coord-v">{coords.lat.toFixed(4)}°</span>
          <span className="map-coord-sep" />
          <span className="map-coord-k">LNG</span>
          <span className="map-coord-v">{coords.lng.toFixed(4)}°</span>
          <span className="map-coord-sep" />
          <span className="map-coord-k">ZOOM</span>
          <span className="map-coord-v">{zoom}x</span>
        </div>

        {/* Legend */}
        <div className="map-legend">
          <p className="map-legend-head">Risk classification</p>
          <div className="map-legend-row">
            <span className="map-legend-swatch healthy" />
            <span>Healthy</span>
            <span className="map-legend-count">{PLOTS.filter(p => p.risk === 'healthy').length}</span>
          </div>
          <div className="map-legend-row">
            <span className="map-legend-swatch moderate" />
            <span>Moderate</span>
            <span className="map-legend-count">{PLOTS.filter(p => p.risk === 'moderate').length}</span>
          </div>
          <div className="map-legend-row">
            <span className="map-legend-swatch critical" />
            <span>Critical</span>
            <span className="map-legend-count">{PLOTS.filter(p => p.risk === 'critical').length}</span>
          </div>
        </div>

        {/* Satellite pass badge */}
        <div className="map-pass">
          <span className="map-pass-dot" />
          <div className="map-pass-text">
            <span className="map-pass-label">Last pass</span>
            <span className="map-pass-value">{SATELLITE_STATUS.lastPass}</span>
          </div>
          <span className="map-pass-sep" />
          <div className="map-pass-text">
            <span className="map-pass-label">Next</span>
            <span className="map-pass-value">{SATELLITE_STATUS.nextPass}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
