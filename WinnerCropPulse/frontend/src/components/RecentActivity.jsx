import { Satellite, ChevronRight } from 'lucide-react';
import { RECENT_ACTIVITY, RISK } from '../data/sampleData';
import './RecentActivity.css';

export default function RecentActivity({ onSelectPlot }) {
  return (
    <section className="recent-section">
      <div className="recent-head">
        <div>
          <h3 className="recent-title">Recent Monitoring Activity</h3>
          <p className="recent-sub">Latest Sentinel-2 plot observations</p>
        </div>
        <button className="recent-all">
          View log
          <ChevronRight size={13} />
        </button>
      </div>

      <div className="recent-table-wrap">
        <table className="recent-table">
          <thead>
            <tr>
              <th>Plot ID</th>
              <th>Crop</th>
              <th>Monitored</th>
              <th>NDVI</th>
              <th>Satellite</th>
              <th>Risk</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {RECENT_ACTIVITY.map((row) => {
              const risk = RISK[row.risk];
              return (
                <tr key={row.plotId} className="recent-row" onClick={() => onSelectPlot?.({ id: row.plotId })}>
                  <td><span className="recent-plot mono">{row.plotId}</span></td>
                  <td><span className="recent-crop">{row.crop}</span></td>
                  <td><span className="recent-date">{row.monitored}</span></td>
                  <td>
                    <span className="recent-ndvi">
                      <span className="recent-ndvi-bar">
                        <span className="recent-ndvi-fill" style={{ width: `${Math.round(row.ndvi * 100)}%`, background: risk.color }} />
                      </span>
                      <span className="recent-ndvi-val mono">{row.ndvi.toFixed(2)}</span>
                    </span>
                  </td>
                  <td>
                    <span className="recent-sat">
                      <Satellite size={12} />
                      {row.satellite}
                    </span>
                  </td>
                  <td>
                    <span className={`recent-risk ${row.risk}`}>
                      <span className="recent-risk-dot" />
                      {risk.label}
                    </span>
                  </td>
                  <td>
                    <ChevronRight size={15} className="recent-chev" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
