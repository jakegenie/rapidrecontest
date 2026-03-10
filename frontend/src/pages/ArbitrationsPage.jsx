import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import { formatDate } from '../utils/helpers';
import './ArbitrationsPage.css';

export default function ArbitrationsPage() {
  const [arbitrations, setArbitrations] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.getArbitrations().then(setArbitrations).catch(console.error);
  }, []);

  const filtered = filter === 'all' ? arbitrations
    : filter === 'active' ? arbitrations.filter(a => a.status === 'open')
    : arbitrations.filter(a => a.status === 'closed');

  return (
    <div className="arbitrations-page">
      <div className="arb-header">
        <h2 className="page-title">Arbitrations</h2>
        <div className="arb-filters">
          <button className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter('all')}>
            All ({arbitrations.length})
          </button>
          <button className={`btn btn-sm ${filter === 'active' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter('active')}>
            Active ({arbitrations.filter(a => a.status === 'open').length})
          </button>
          <button className={`btn btn-sm ${filter === 'closed' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setFilter('closed')}>
            Closed ({arbitrations.filter(a => a.status === 'closed').length})
          </button>
        </div>
      </div>

      <div className="arb-table-wrap">
        <table className="arb-table">
          <thead>
            <tr>
              <th>Active</th>
              <th>Stock #</th>
              <th>VIN</th>
              <th>Vehicle</th>
              <th>Current Step</th>
              <th>Issue</th>
              <th>Notes</th>
              <th>Receivable</th>
              <th>Age (days)</th>
              <th>Status</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id} className={`arb-row ${a.status === 'open' ? 'arb-active' : ''}`}>
                <td className="center-cell">
                  <input type="checkbox" checked={a.in_active_arbitration === 1} readOnly />
                </td>
                <td className="stock-cell">{a.stock_number}</td>
                <td className="vin-cell">{a.vin}</td>
                <td>{a.year} {a.make} {a.model}</td>
                <td>{a.step_name}</td>
                <td className="issue-cell">{a.issue}</td>
                <td className="notes-cell">{a.notes}</td>
                <td className="amount-cell">
                  {a.receivable_amount ? `$${a.receivable_amount.toLocaleString()}` : '—'}
                </td>
                <td className="center-cell">{a.age_days}</td>
                <td>
                  <span className={`badge ${a.status === 'open' ? 'badge-warning' : 'badge-success'}`}>
                    {a.status}
                  </span>
                </td>
                <td>{formatDate(a.created_at)}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="11" style={{ textAlign: 'center', padding: 40 }}>No arbitrations found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
