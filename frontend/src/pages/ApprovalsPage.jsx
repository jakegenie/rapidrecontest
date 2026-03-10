import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import './ApprovalsPage.css';

export default function ApprovalsPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getVehicles().then(data => {
      setVehicles(data);
      setLoading(false);
    }).catch(console.error);
  }, []);

  // Get all work items that need approval across all vehicles
  const [workItems, setWorkItems] = useState([]);

  useEffect(() => {
    // Fetch details for all vehicles to get work items
    Promise.all(vehicles.map(v => api.getVehicle(v.id)))
      .then(details => {
        const allItems = details.flatMap(d =>
          (d.workItems || []).map(wi => ({
            ...wi,
            vehicle: d,
          }))
        );
        setWorkItems(allItems);
      })
      .catch(console.error);
  }, [vehicles]);

  const pending = workItems.filter(wi => wi.status === 'recommended');
  const approved = workItems.filter(wi => wi.status === 'approved');
  const declined = workItems.filter(wi => wi.status === 'declined');

  return (
    <div className="approvals-page">
      <div className="approvals-header">
        <h2 className="page-title">Approvals</h2>
      </div>

      <div className="approvals-summary">
        <div className="approval-stat">
          <span className="stat-count pending">{pending.length}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="approval-stat">
          <span className="stat-count approved">{approved.length}</span>
          <span className="stat-label">Approved</span>
        </div>
        <div className="approval-stat">
          <span className="stat-count declined">{declined.length}</span>
          <span className="stat-label">Declined</span>
        </div>
        <div className="approval-stat">
          <span className="stat-count total">{workItems.length}</span>
          <span className="stat-label">Total</span>
        </div>
      </div>

      <div className="approvals-table-wrap">
        <table className="approvals-table">
          <thead>
            <tr>
              <th>Stock #</th>
              <th>Vehicle</th>
              <th>Step</th>
              <th>Description</th>
              <th>Category</th>
              <th>Est. Cost</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {workItems.map(wi => (
              <tr key={wi.id} className={`wi-status-${wi.status}`}>
                <td className="stock-cell">{wi.vehicle?.stock_number}</td>
                <td>{wi.vehicle?.year} {wi.vehicle?.make} {wi.vehicle?.model}</td>
                <td>{wi.step_name}</td>
                <td>{wi.description}</td>
                <td>{wi.category}</td>
                <td>${wi.estimated_cost?.toFixed(2)}</td>
                <td>
                  <span className={`badge badge-${wi.status === 'approved' ? 'success' : wi.status === 'declined' ? 'danger' : 'info'}`}>
                    {wi.status}
                  </span>
                </td>
                <td>
                  {wi.status === 'recommended' && (
                    <div className="action-btns">
                      <button className="btn btn-sm" style={{ background: '#4CAF50', color: 'white' }}
                        onClick={() => api.updateWorkItem(wi.id, { status: 'approved', approved_cost: wi.estimated_cost, approved_by: 'Manager' }).then(() => window.location.reload())}>
                        Approve
                      </button>
                      <button className="btn btn-sm" style={{ background: '#F44336', color: 'white' }}
                        onClick={() => api.updateWorkItem(wi.id, { status: 'declined', declined_reason: 'Not needed' }).then(() => window.location.reload())}>
                        Decline
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {workItems.length === 0 && (
              <tr><td colSpan="8" style={{ textAlign: 'center', padding: 40 }}>
                {loading ? 'Loading...' : 'No work items found'}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
