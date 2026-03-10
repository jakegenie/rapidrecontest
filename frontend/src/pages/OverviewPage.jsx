import { useState, useEffect } from 'react';
import StepSidebar from '../components/StepSidebar';
import { api } from '../utils/api';
import { formatDIS, formatDIR, getDISColor } from '../utils/helpers';
import './OverviewPage.css';

export default function OverviewPage() {
  const [selectedStepId, setSelectedStepId] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getVehicles(selectedStepId)
      .then(setVehicles)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedStepId]);

  return (
    <div className="page-with-sidebar">
      <StepSidebar selectedStepId={selectedStepId} onStepSelect={setSelectedStepId} />
      <div className="overview-main">
        <div className="overview-header">
          <h2 className="page-title">Overview</h2>
          <div className="overview-actions">
            <button className="btn btn-outline btn-sm">Hide retail image</button>
            <button className="btn btn-outline btn-sm">Print</button>
            <button className="btn btn-primary btn-sm">Add vehicle</button>
          </div>
        </div>
        <div className="overview-table-wrap">
          <table className="overview-table">
            <thead>
              <tr>
                <th className="col-flag"></th>
                <th className="col-num">#</th>
                <th className="col-step">Step</th>
                <th className="col-img">Retail Image</th>
                <th className="col-fav"></th>
                <th className="col-stock">Stock #</th>
                <th className="col-media">Media</th>
                <th className="col-vehicle">Vehicle</th>
                <th className="col-dis">DIS</th>
                <th className="col-dir">DIR</th>
                <th className="col-dms">DMS</th>
                <th className="col-recalls">Recalls</th>
                <th className="col-notes">Notes</th>
                <th className="col-expand"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="14" style={{ textAlign: 'center', padding: 40 }}>Loading...</td></tr>
              ) : vehicles.length === 0 ? (
                <tr><td colSpan="14" style={{ textAlign: 'center', padding: 40 }}>No vehicles in this step</td></tr>
              ) : vehicles.map((v, idx) => (
                <tr key={v.id} className="vehicle-row">
                  <td className="col-flag">
                    <span className="step-flag" style={{ color: v.step_color }}>&#9660;</span>
                  </td>
                  <td className="col-num">{idx + 1}</td>
                  <td className="col-step">
                    <span className="step-label">{v.step_name}</span>
                  </td>
                  <td className="col-img">
                    <div className="vehicle-thumb">
                      <div className="thumb-placeholder">
                        <span>{v.year} {v.make}</span>
                      </div>
                    </div>
                  </td>
                  <td className="col-fav">
                    <span className="star">&#9734;</span>
                  </td>
                  <td className="col-stock">
                    <span className="stock-number">{v.stock_number}</span>
                    {v.in_active_arbitration ? <span className="arb-icon" title="In Arbitration">&#9888;</span> : null}
                    <span className="edit-icon">&#9998;</span>
                  </td>
                  <td className="col-media">
                    <span className="media-count">{v.recalls > 0 ? `${v.recalls}/` : ''}—</span>
                  </td>
                  <td className="col-vehicle">
                    <div className="vehicle-info">
                      <strong>{v.make} {v.model} {v.trim || ''}</strong>
                      <div className="vehicle-sub">{v.vin}</div>
                      <div className="vehicle-sub">{v.year}, {v.exterior_color},</div>
                      <div className="vehicle-sub">ODO {v.mileage?.toLocaleString()}</div>
                    </div>
                  </td>
                  <td className="col-dis">
                    {v.hours_in_step ? (
                      <span className={getDISColor(v.hours_in_step)}>
                        {formatDIS(v.hours_in_step)}
                      </span>
                    ) : '—'}
                  </td>
                  <td className="col-dir">{formatDIR(v.days_in_recon)}</td>
                  <td className="col-dms">{v.in_dms ? '' : ''}</td>
                  <td className="col-recalls">{v.recalls || ''}</td>
                  <td className="col-notes">
                    <div className="notes-preview">
                      <div>ARBITRATION DATE:</div>
                      <div>MODIFICATIONS:</div>
                      <div>Sellable Rating: {v.sellable_score || ''}</div>
                      <div>ODOR:</div>
                      <div>Mi / KM Verified:</div>
                      <div>Detail Rating: {v.detail_score || ''}</div>
                      <div>Condition Rating (Final Photo): {v.condition_score || ''}</div>
                      <div>Frontline Audit:</div>
                    </div>
                  </td>
                  <td className="col-expand">
                    <span className="expand-btn" title="Expand">+</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
