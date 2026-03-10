import { useState, useEffect } from 'react';
import StepSidebar from '../components/StepSidebar';
import VehicleDetail from '../components/VehicleDetail';
import { api } from '../utils/api';
import { formatDIS, formatDIR, getDISColor } from '../utils/helpers';
import './DetailsPage.css';

export default function DetailsPage() {
  const [selectedStepId, setSelectedStepId] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [vehicleDetail, setVehicleDetail] = useState(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.getVehicles(selectedStepId, search)
      .then(data => {
        setVehicles(data);
        if (data.length > 0 && !selectedVehicleId) {
          setSelectedVehicleId(data[0].id);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedStepId, search]);

  useEffect(() => {
    if (selectedVehicleId) {
      api.getVehicle(selectedVehicleId).then(setVehicleDetail).catch(console.error);
    }
  }, [selectedVehicleId]);

  const selectedStep = vehicles.length > 0 ? vehicles[0]?.step_name : 'All';
  const stepCount = vehicles.length;

  return (
    <div className="page-with-sidebar">
      <StepSidebar selectedStepId={selectedStepId} onStepSelect={(id) => { setSelectedStepId(id); setSelectedVehicleId(null); setVehicleDetail(null); }} />
      <div className="details-main">
        <div className="details-header">
          <div>
            <h2 className="page-title">Details view</h2>
          </div>
          <div className="details-actions">
            <input
              type="text"
              placeholder="Search this list of vehicles"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
            <button className="btn btn-primary btn-sm">Add vehicle</button>
          </div>
        </div>

        {/* Step header */}
        <div className="step-header-bar">
          <span className="step-header-name" style={{ color: 'var(--primary)' }}>
            {selectedStepId ? vehicles[0]?.step_name || 'Step' : 'All Vehicles'}
          </span>
          <span className="step-header-count">{stepCount}</span>
        </div>

        {/* Vehicle list table */}
        <div className="details-vehicle-list">
          <table className="details-table">
            <thead>
              <tr>
                <th></th>
                <th>Stock#</th>
                <th>VIN</th>
                <th>Vehicle</th>
                <th>Recalls</th>
                <th>Media</th>
                <th title="Alerts">!</th>
                <th title="Pending">&#8635;</th>
                <th title="Issues">&#9888;</th>
                <th title="Complete">&#10004;</th>
                <th>DIS</th>
                <th>DIR</th>
                <th>DMS</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map(v => (
                <tr
                  key={v.id}
                  className={`details-vehicle-row ${selectedVehicleId === v.id ? 'selected' : ''}`}
                  onClick={() => setSelectedVehicleId(v.id)}
                >
                  <td><span className="star">&#9734;</span></td>
                  <td className="stock-cell">{v.stock_number}</td>
                  <td className="vin-cell">{v.vin}</td>
                  <td className="vehicle-cell">
                    <strong>{v.make} {v.model} {v.trim || ''}</strong> {v.year},
                    <br />{v.exterior_color}, ODO {v.mileage?.toLocaleString()}
                  </td>
                  <td className="center-cell">{v.recalls || ''}</td>
                  <td className="center-cell">—</td>
                  <td className="center-cell">—</td>
                  <td className="center-cell">—</td>
                  <td className="center-cell">—</td>
                  <td className="center-cell">—</td>
                  <td className="center-cell">
                    {v.hours_in_step ? (
                      <span className={getDISColor(v.hours_in_step)}>
                        {formatDIS(v.hours_in_step)}
                      </span>
                    ) : '—'}
                  </td>
                  <td className="center-cell">{formatDIR(v.days_in_recon)}</td>
                  <td className="center-cell">{v.recalls || ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Vehicle detail panel */}
        {vehicleDetail && (
          <VehicleDetail
            vehicle={vehicleDetail}
            onRefresh={() => api.getVehicle(selectedVehicleId).then(setVehicleDetail)}
          />
        )}
      </div>
    </div>
  );
}
