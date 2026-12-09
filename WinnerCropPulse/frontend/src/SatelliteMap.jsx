
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Polygon,
  Tooltip,
  ZoomControl
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

const plots = [
  {
    id: "CP-001",
    name: "North Field",
    crop: "Paddy",
    risk: "Healthy",
    area: "2.4 acres",
    positions: [
      [12.524, 76.901],
      [12.526, 76.906],
      [12.522, 76.909],
      [12.520, 76.904]
    ]
  },
  {
    id: "CP-002",
    name: "East Field",
    crop: "Sugarcane",
    risk: "Moderate",
    area: "3.1 acres",
    positions: [
      [12.527, 76.909],
      [12.530, 76.914],
      [12.525, 76.917],
      [12.522, 76.912]
    ]
  },
  {
    id: "CP-003",
    name: "South Field",
    crop: "Ragi",
    risk: "Critical",
    area: "1.8 acres",
    positions: [
      [12.519, 76.908],
      [12.522, 76.913],
      [12.518, 76.916],
      [12.515, 76.911]
    ]
  },
  {
    id: "CP-004",
    name: "West Field",
    crop: "Paddy",
    risk: "Healthy",
    area: "2.7 acres",
    positions: [
      [12.524, 76.896],
      [12.527, 76.900],
      [12.523, 76.904],
      [12.520, 76.900]
    ]
  }
];

const riskColors = {
  Healthy: "#70C77A",
  Moderate: "#E7B84F",
  Critical: "#E66B5D"
};

export default function SatelliteMap() {
  const [selected, setSelected] = useState(plots[0]);
  const [scanning, setScanning] = useState(false);

  function scanPlots() {
    setScanning(true);
    setTimeout(() => setScanning(false), 3000);
  }

  return (
    <div className="satellite-container">
      <div className="satellite-map">
        <MapContainer
          center={[12.523, 76.906]}
          zoom={16}
          zoomControl={false}
          scrollWheelZoom={true}
          className="leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />

          {plots.map((plot) => (
            <Polygon
              key={plot.id}
              positions={plot.positions}
              pathOptions={{
                color: riskColors[plot.risk],
                fillColor: riskColors[plot.risk],
                fillOpacity: selected.id === plot.id ? 0.38 : 0.22,
                weight: selected.id === plot.id ? 3 : 2
              }}
              eventHandlers={{
                click: () => setSelected(plot)
              }}
            >
              <Tooltip sticky>
                <strong>{plot.name}</strong>
                <br />
                {plot.risk} · {plot.area}
              </Tooltip>
            </Polygon>
          ))}

          <ZoomControl position="bottomright" />
        </MapContainer>

        {scanning && (
          <div className="satellite-scan">
            <div className="scan-beam"></div>
            <span>ANALYSING AGRICULTURAL PLOTS</span>
          </div>
        )}

        <div className="map-caption">
          <span className="map-live-dot"></span>
          SATELLITE IMAGERY
        </div>

        <button className="map-scan-button" onClick={scanPlots}>
          {scanning ? "Scanning..." : "Run plot scan"}
        </button>
      </div>

      <div className="selected-plot">
        <div>
          <span className="plot-caption">SELECTED AGRICULTURAL PLOT</span>
          <h4>{selected.name}</h4>
          <p>{selected.id} · {selected.crop} · {selected.area}</p>
        </div>

        <span
          className="plot-risk"
          style={{
            color: riskColors[selected.risk],
            background: `${riskColors[selected.risk]}20`
          }}
        >
          {selected.risk}
        </span>
      </div>

      <div className="map-legend">
        <span><i style={{background: riskColors.Healthy}}/> Healthy</span>
        <span><i style={{background: riskColors.Moderate}}/> Moderate</span>
        <span><i style={{background: riskColors.Critical}}/> Critical</span>
      </div>

      <p className="map-disclaimer">
        Illustrative demo plot boundaries · Satellite imagery by Esri
      </p>
    </div>
  );
}
