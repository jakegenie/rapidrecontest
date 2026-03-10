import { useState } from 'react';
import { formatDIS, formatDIR, formatDate, formatDateTime } from '../utils/helpers';
import './VehicleDetail.css';

export default function VehicleDetail({ vehicle, onRefresh }) {
  const [showInfo, setShowInfo] = useState(true);
  const [activeMediaTab, setActiveMediaTab] = useState('retail');

  const v = vehicle;

  return (
    <div className="vehicle-detail">
      {/* Vehicle header line */}
      <div className="vd-header">
        <span className="vd-step-badge" style={{ color: v.step_color }}>&#9660;</span>
        <span className="vd-step-name">{v.step_name}</span>
        <span className="vd-stock">{v.stock_number}</span>
        <span className="vd-title">{v.make} {v.model} {v.trim || ''} {v.year}, {v.exterior_color}, ODO {v.mileage?.toLocaleString()}</span>
        <button className="btn btn-outline btn-sm" onClick={() => setShowInfo(!showInfo)}>
          {showInfo ? 'Hide info' : 'Show info'}
        </button>
      </div>

      {showInfo && (
        <div className="vd-info-panel">
          {/* Scores banner */}
          <div className="vd-scores-banner">
            <div className="vd-score-item">
              <span className="vd-score-label">Sellable Score</span>
              <span className={`vd-score-value ${v.sellable_score ? 'has-score' : ''}`}>
                {v.sellable_score || '—'}
              </span>
            </div>
            <div className="vd-score-item">
              <span className="vd-score-label">Detail Score</span>
              <span className={`vd-score-value ${v.detail_score ? 'has-score' : ''}`}>
                {v.detail_score || '—'}
              </span>
            </div>
            <div className="vd-score-item">
              <span className="vd-score-label">Condition Score</span>
              <span className={`vd-score-value ${v.condition_score ? 'has-score' : ''}`}>
                {v.condition_score || '—'}
              </span>
            </div>
          </div>

          {/* Info grid with image */}
          <div className="vd-info-grid">
            <div className="vd-image-col">
              <div className="vd-main-image">
                <div className="vd-image-placeholder">
                  <div className="new-arrival-badge">NEW ARRIVAL</div>
                  <div className="dealer-name">{v.business_unit || 'DEALER'}</div>
                </div>
              </div>
              <div className="vd-integrations">
                <span className="integration-badge oem">OEM sticker</span>
                <span className="integration-badge vintel">VinTel &#10004;</span>
              </div>
              <div className="vd-sub-text">(See more images in the images panel)</div>
            </div>

            <div className="vd-fields-col">
              <div className="vd-fields-grid">
                <div className="vd-field">
                  <span className="vd-field-label">Stock #</span>
                  <span className="vd-field-value">{v.stock_number}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Interior color</span>
                  <span className="vd-field-value">{v.interior_color || '—'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">DMS Status</span>
                  <span className="vd-field-value">{v.dms_status || '—'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">VIN</span>
                  <span className="vd-field-value mono">{v.vin}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">ODO</span>
                  <span className="vd-field-value">{v.mileage?.toLocaleString()}</span>
                  <span className="edit-icon">&#9998;</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">First import</span>
                  <span className="vd-field-value">{v.first_import ? formatDate(v.first_import) : formatDate(v.created_at)}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Recon step</span>
                  <span className="vd-field-value">{v.step_name}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Price</span>
                  <span className="vd-field-value">{v.price ? `$${v.price.toLocaleString()}` : '—'}</span>
                  <span className="edit-icon">&#9998;</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Acquired</span>
                  <span className="vd-field-value">{formatDate(v.acquired_date)}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Year</span>
                  <span className="vd-field-value">{v.year}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Transmission</span>
                  <span className="vd-field-value">{v.transmission || '—'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">New/Used</span>
                  <span className="vd-field-value">{v.vehicle_type}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Make</span>
                  <span className="vd-field-value">{v.make}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Engine</span>
                  <span className="vd-field-value">{v.engine || '—'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">QR code</span>
                  <span className="vd-field-value">{v.qr_code || 'No QR sticker assigned'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Model</span>
                  <span className="vd-field-value">{v.model}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Package</span>
                  <span className="vd-field-value">{v.package || '—'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Business unit</span>
                  <span className="vd-field-value">{v.business_unit || '—'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">Trim</span>
                  <span className="vd-field-value">{v.trim || '—'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">DIS</span>
                  <span className="vd-field-value">{formatDIS(v.hours_in_step || 0)}</span>
                </div>
                <div className="vd-field"></div>
                <div className="vd-field">
                  <span className="vd-field-label">Body</span>
                  <span className="vd-field-value">{v.body_style || '—'}</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">DIR</span>
                  <span className="vd-field-value">{formatDIR(v.days_in_recon)}</span>
                </div>
                <div className="vd-field"></div>
                <div className="vd-field">
                  <span className="vd-field-label">Exterior color</span>
                  <span className="vd-field-value">{v.exterior_color || '—'}</span>
                  <span className="edit-icon">&#9998;</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">In DMS</span>
                  <span className="vd-field-value">{v.in_dms ? 'Yes' : 'No'}</span>
                </div>
                <div className="vd-field"></div>
              </div>

              {/* Other fields row */}
              <div className="vd-other-fields">
                {[1,2,3,4,5,6].map(n => (
                  <div key={n} className="vd-field">
                    <span className="vd-field-label">Other {n}</span>
                    <span className="vd-field-value">—</span>
                  </div>
                ))}
                <div className="vd-field">
                  <span className="vd-field-label">UVICPO Inspection</span>
                  <span className="vd-field-value">—</span>
                </div>
                <div className="vd-field">
                  <span className="vd-field-label">UVICPO RO #</span>
                  <span className="vd-field-value">—</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Work Items & Forms section */}
      <div className="vd-work-forms">
        <div className="vd-work-section">
          <div className="vd-section-tabs">
            <span className="vd-tab active" style={{ color: 'var(--primary)' }}>
              Work items <span className="tab-count">{v.workItems?.length || 0}</span>
            </span>
            <span className="vd-tab-total">Total {v.workItems?.reduce((s, w) => s + (w.approved_cost || w.estimated_cost || 0), 0) || 0}</span>
          </div>
          <div className="vd-tab-divider" />
          <div className="vd-section-tabs">
            <span className="vd-tab" style={{ color: 'var(--primary)' }}>
              Forms <span className="tab-count">{v.forms?.length || 0}</span>
            </span>
            <span className="vd-tab">Mech</span>
          </div>

          <div className="vd-work-toolbar">
            <button className="btn btn-outline btn-sm">Select all</button>
            <button className="btn btn-outline btn-sm">Change status</button>
            <span className="toolbar-label">Phase</span>
            <input type="text" placeholder="Click here to filter by phase..." className="phase-filter" />
          </div>

          {/* Work items list */}
          {v.workItems && v.workItems.length > 0 ? (
            <table className="work-items-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Phase</th>
                  <th>Est. Cost</th>
                  <th>Approved</th>
                  <th>Status</th>
                  <th>By</th>
                </tr>
              </thead>
              <tbody>
                {v.workItems.map(wi => (
                  <tr key={wi.id} className={`wi-row wi-${wi.status}`}>
                    <td><input type="checkbox" /></td>
                    <td>{wi.description}</td>
                    <td>{wi.category || '—'}</td>
                    <td>{wi.phase || '—'}</td>
                    <td>${wi.estimated_cost?.toFixed(2)}</td>
                    <td>{wi.approved_cost != null ? `$${wi.approved_cost.toFixed(2)}` : '—'}</td>
                    <td>
                      <span className={`badge badge-${wi.status === 'approved' ? 'success' : wi.status === 'declined' ? 'danger' : 'info'}`}>
                        {wi.status}
                      </span>
                    </td>
                    <td>{wi.created_by || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="vd-empty">
              No work items for this vehicle. Start adding work items by clicking the <span className="add-icon">+</span> sign.
            </div>
          )}

          {/* Forms section */}
          {v.forms && v.forms.length > 0 ? (
            <div className="forms-list">
              {v.forms.map(f => (
                <div key={f.id} className="form-item">
                  <span className="form-name">{f.form_name}</span>
                  <span className="form-by">{f.submitted_by}</span>
                  <span className="form-date">{formatDateTime(f.created_at)}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="vd-empty forms-empty">
              <span style={{ color: 'var(--primary)' }}>There are no forms added to this vehicle.</span>
              <br />Click on the <span className="add-icon">+</span> icon to add forms.
            </div>
          )}
        </div>

        {/* Right side action buttons */}
        <div className="vd-work-actions">
          <button className="btn btn-outline btn-sm" title="Hide info">Hide info</button>
          <button className="add-tagged-btn" title="Add tagged media">+ Hide tagged media</button>
        </div>
      </div>

      {/* Media & Side panels */}
      <div className="vd-bottom-panels">
        <div className="vd-media-panel">
          <div className="vd-media-header">
            <span className="section-title">Media</span>
            <span className="media-page">1 of 1</span>
            <div className="media-tabs">
              {['retail', 'recon', 'appraisal'].map(tab => (
                <button
                  key={tab}
                  className={`media-tab ${activeMediaTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveMediaTab(tab)}
                  style={activeMediaTab === tab ? {
                    background: tab === 'retail' ? '#F44336' : tab === 'recon' ? '#FF9800' : '#4CAF50',
                    color: 'white'
                  } : {}}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="vd-media-grid">
            <div className="media-placeholder">
              <div className="new-arrival-badge">NEW ARRIVAL</div>
              <div className="dealer-name">{v.business_unit || 'DEALER'}</div>
            </div>
          </div>
        </div>

        <div className="vd-side-panels">
          {/* Vendor Messages */}
          <div className="vd-side-section">
            <h3 className="section-title">Vendor messages</h3>
            <div className="vd-side-content">
              {v.vendorMessages && v.vendorMessages.length > 0 ? (
                v.vendorMessages.map(vm => (
                  <div key={vm.id} className="vendor-msg">
                    <strong>{vm.vendor_name}</strong>: {vm.message}
                  </div>
                ))
              ) : (
                <span className="empty-text">No vendor assigned.</span>
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="vd-side-section">
            <div className="vd-side-header">
              <h3 className="section-title">Notes</h3>
              <button className="add-icon-btn" title="Add note">+</button>
            </div>
            <div className="vd-side-content notes-content">
              {v.notes && v.notes.map(n => (
                <div key={n.id} className="note-item">{n.content}</div>
              ))}
            </div>
          </div>

          {/* Appraisal Information */}
          <div className="vd-side-section">
            <h3 className="section-title">Appraisal information</h3>
            <div className="vd-side-content">
              <div className="appraisal-grid">
                <div className="appraisal-field">
                  <span className="appraisal-label">Sales person</span>
                  <span className="appraisal-value">{v.appraisal?.sales_person || '—'}</span>
                </div>
                <div className="appraisal-field">
                  <span className="appraisal-label">Appraiser</span>
                  <span className="appraisal-value">{v.appraisal?.appraiser || '—'}</span>
                </div>
                <div className="appraisal-field">
                  <span className="appraisal-label">Recon estimate</span>
                  <span className="appraisal-value">{v.appraisal?.recon_estimate || '—'}</span>
                </div>
                <div className="appraisal-field">
                  <span className="appraisal-label">Appraisal note</span>
                  <span className="appraisal-value">{v.appraisal?.appraisal_note || '—'}</span>
                </div>
              </div>
              <div className="appraisal-footnote">
                Appraisal information is provided by your data provider
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="vd-side-section">
            <h3 className="section-title">Location</h3>
            <div className="vd-side-content">
              <span className="empty-text">No location information available.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vehicle Timeline */}
      <div className="vd-timeline-section">
        <div className="vd-timeline-header">
          <span className="section-title">Vehicle timeline</span>
          <span className="timeline-total">{formatDIR(v.days_in_recon)}*</span>
        </div>
        <table className="timeline-table">
          <thead>
            <tr>
              <th>Entered step on</th>
              <th>Step</th>
              <th>Time in step</th>
              <th>Staff</th>
            </tr>
          </thead>
          <tbody>
            {v.timeline && v.timeline.map(t => {
              const entered = new Date(t.entered_at);
              const exited = t.exited_at ? new Date(t.exited_at) : new Date();
              const hoursInStep = (exited - entered) / (1000 * 60 * 60);
              return (
                <tr key={t.id}>
                  <td>{formatDateTime(t.entered_at)}</td>
                  <td>{t.step_name}</td>
                  <td>{formatDIS(hoursInStep)}</td>
                  <td>{t.moved_by || '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="timeline-footnote">
          * Time is measured as total elapsed time which includes days, nights and weekends.
        </div>
      </div>
    </div>
  );
}
