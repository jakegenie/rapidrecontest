const express = require('express');
const cors = require('cors');
const db = require('./database');

// Auto-seed if database is empty
const stepCount = db.prepare('SELECT COUNT(*) as count FROM recon_steps').get().count;
if (stepCount === 0) {
  console.log('Empty database detected, running seed...');
  require('./seed');
}

const app = express();
app.use(cors());
app.use(express.json());

// Get all recon steps with vehicle counts
app.get('/api/steps', (req, res) => {
  const steps = db.prepare(`
    SELECT rs.*,
      COUNT(v.id) as vehicle_count,
      SUM(CASE WHEN julianday('now') - julianday(vt.entered_at) >= (rs.time_goal_hours / 24.0) THEN 1 ELSE 0 END) as over_goal_count,
      SUM(CASE WHEN julianday('now') - julianday(vt.entered_at) >= (rs.time_goal_hours / 12.0) THEN 1 ELSE 0 END) as critical_count
    FROM recon_steps rs
    LEFT JOIN vehicles v ON v.current_step_id = rs.id
    LEFT JOIN vehicle_timeline vt ON vt.vehicle_id = v.id AND vt.step_id = rs.id AND vt.exited_at IS NULL
    GROUP BY rs.id
    ORDER BY rs.display_order
  `).all();
  res.json(steps);
});

// Get vehicles, optionally filtered by step
app.get('/api/vehicles', (req, res) => {
  const { step_id, search } = req.query;
  let query = `
    SELECT v.*,
      rs.name as step_name,
      rs.color as step_color,
      vt.entered_at as step_entered_at,
      ROUND((julianday('now') - julianday(vt.entered_at)) * 24, 0) as hours_in_step,
      CASE WHEN v.recon_start_date IS NOT NULL
        THEN ROUND(julianday('now') - julianday(v.recon_start_date), 1)
        ELSE NULL END as days_in_recon,
      CASE WHEN v.acquired_date IS NOT NULL
        THEN ROUND(julianday('now') - julianday(v.acquired_date), 1)
        ELSE NULL END as days_since_acquired
    FROM vehicles v
    LEFT JOIN recon_steps rs ON rs.id = v.current_step_id
    LEFT JOIN vehicle_timeline vt ON vt.vehicle_id = v.id AND vt.step_id = v.current_step_id AND vt.exited_at IS NULL
    WHERE 1=1
  `;
  const params = [];
  if (step_id) {
    query += ' AND v.current_step_id = ?';
    params.push(step_id);
  }
  if (search) {
    query += ' AND (v.stock_number LIKE ? OR v.vin LIKE ? OR v.make LIKE ? OR v.model LIKE ?)';
    const s = `%${search}%`;
    params.push(s, s, s, s);
  }
  query += ' ORDER BY v.acquired_date DESC';
  res.json(db.prepare(query).all(...params));
});

// Get single vehicle with full detail
app.get('/api/vehicles/:id', (req, res) => {
  const vehicle = db.prepare(`
    SELECT v.*,
      rs.name as step_name,
      rs.color as step_color,
      CASE WHEN v.recon_start_date IS NOT NULL
        THEN ROUND(julianday('now') - julianday(v.recon_start_date), 1)
        ELSE NULL END as days_in_recon,
      CASE WHEN v.acquired_date IS NOT NULL
        THEN ROUND(julianday('now') - julianday(v.acquired_date), 1)
        ELSE NULL END as days_since_acquired
    FROM vehicles v
    LEFT JOIN recon_steps rs ON rs.id = v.current_step_id
    WHERE v.id = ?
  `).get(req.params.id);

  if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

  const timeline = db.prepare(`
    SELECT vt.*, rs.name as step_name
    FROM vehicle_timeline vt
    LEFT JOIN recon_steps rs ON rs.id = vt.step_id
    WHERE vt.vehicle_id = ?
    ORDER BY vt.entered_at ASC
  `).all(req.params.id);

  const workItems = db.prepare(`
    SELECT wi.*, rs.name as step_name
    FROM work_items wi
    LEFT JOIN recon_steps rs ON rs.id = wi.step_id
    WHERE wi.vehicle_id = ?
    ORDER BY wi.created_at DESC
  `).all(req.params.id);

  const forms = db.prepare(`
    SELECT fs.*, ft.name as form_name, ft.form_type
    FROM form_submissions fs
    LEFT JOIN form_templates ft ON ft.id = fs.form_template_id
    WHERE fs.vehicle_id = ?
    ORDER BY fs.created_at DESC
  `).all(req.params.id);

  const photos = db.prepare('SELECT * FROM photos WHERE vehicle_id = ? ORDER BY created_at DESC').all(req.params.id);
  const notes = db.prepare('SELECT * FROM notes WHERE vehicle_id = ? ORDER BY created_at DESC').all(req.params.id);
  const arbitrations = db.prepare('SELECT * FROM arbitrations WHERE vehicle_id = ? ORDER BY created_at DESC').all(req.params.id);
  const vendorMessages = db.prepare('SELECT * FROM vendor_messages WHERE vehicle_id = ? ORDER BY created_at DESC').all(req.params.id);
  const appraisal = db.prepare('SELECT * FROM appraisal_info WHERE vehicle_id = ?').get(req.params.id);

  res.json({ ...vehicle, timeline, workItems, forms, photos, notes, arbitrations, vendorMessages, appraisal });
});

// Move vehicle to next step
app.post('/api/vehicles/:id/move', (req, res) => {
  const { step_id, moved_by } = req.body;
  const vehicle = db.prepare('SELECT * FROM vehicles WHERE id = ?').get(req.params.id);
  if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

  const now = new Date().toISOString();

  // Close current timeline entry
  db.prepare('UPDATE vehicle_timeline SET exited_at = ? WHERE vehicle_id = ? AND exited_at IS NULL')
    .run(now, req.params.id);

  // Create new timeline entry
  db.prepare('INSERT INTO vehicle_timeline (vehicle_id, step_id, moved_by, entered_at) VALUES (?, ?, ?, ?)')
    .run(req.params.id, step_id, moved_by || 'User', now);

  // Check if this is the first recon step and set recon_start_date
  const step = db.prepare('SELECT * FROM recon_steps WHERE id = ?').get(step_id);
  if (step.is_first_recon_step && !vehicle.recon_start_date) {
    db.prepare('UPDATE vehicles SET recon_start_date = ? WHERE id = ?').run(now, req.params.id);
  }

  // Check if this is frontline audit step - set frontline_date
  if (step.name === 'Frontline Audit' && !vehicle.frontline_date) {
    db.prepare('UPDATE vehicles SET frontline_date = ? WHERE id = ?').run(now, req.params.id);
  }

  // Update current step
  db.prepare('UPDATE vehicles SET current_step_id = ? WHERE id = ?').run(step_id, req.params.id);

  res.json({ success: true });
});

// Add work item
app.post('/api/vehicles/:id/work-items', (req, res) => {
  const { description, category, phase, estimated_cost, created_by } = req.body;
  const result = db.prepare(`
    INSERT INTO work_items (vehicle_id, step_id, description, category, phase, estimated_cost, created_by)
    VALUES (?, (SELECT current_step_id FROM vehicles WHERE id = ?), ?, ?, ?, ?, ?)
  `).run(req.params.id, req.params.id, description, category, phase, estimated_cost, created_by || 'User');
  res.json({ id: result.lastInsertRowid });
});

// Update work item status
app.patch('/api/work-items/:id', (req, res) => {
  const { status, approved_cost, approved_by, declined_reason } = req.body;
  db.prepare(`
    UPDATE work_items SET status = ?, approved_cost = ?, approved_by = ?, declined_reason = ?, updated_at = datetime('now')
    WHERE id = ?
  `).run(status, approved_cost, approved_by, declined_reason, req.params.id);
  res.json({ success: true });
});

// Add note
app.post('/api/vehicles/:id/notes', (req, res) => {
  const { content, created_by } = req.body;
  const result = db.prepare('INSERT INTO notes (vehicle_id, content, created_by) VALUES (?, ?, ?)')
    .run(req.params.id, content, created_by || 'User');
  res.json({ id: result.lastInsertRowid });
});

// Add arbitration
app.post('/api/vehicles/:id/arbitrations', (req, res) => {
  const { issue, notes, receivable_amount, created_by } = req.body;
  db.prepare('UPDATE vehicles SET in_active_arbitration = 1 WHERE id = ?').run(req.params.id);
  const result = db.prepare(`
    INSERT INTO arbitrations (vehicle_id, issue, notes, receivable_amount, created_by)
    VALUES (?, ?, ?, ?, ?)
  `).run(req.params.id, issue, notes, receivable_amount, created_by || 'User');
  res.json({ id: result.lastInsertRowid });
});

// Get all arbitrations (spreadsheet view)
app.get('/api/arbitrations', (req, res) => {
  const arbs = db.prepare(`
    SELECT a.*, v.vin, v.stock_number, v.year, v.make, v.model, v.in_active_arbitration,
      rs.name as step_name
    FROM arbitrations a
    JOIN vehicles v ON v.id = a.vehicle_id
    LEFT JOIN recon_steps rs ON rs.id = v.current_step_id
    ORDER BY a.created_at DESC
  `).all();
  res.json(arbs);
});

// Get form templates
app.get('/api/form-templates', (req, res) => {
  res.json(db.prepare('SELECT * FROM form_templates ORDER BY id').all());
});

// Submit form
app.post('/api/vehicles/:id/forms', (req, res) => {
  const { form_template_id, data_json, submitted_by } = req.body;
  const result = db.prepare(`
    INSERT INTO form_submissions (vehicle_id, form_template_id, submitted_by, data_json)
    VALUES (?, ?, ?, ?)
  `).run(req.params.id, form_template_id, submitted_by || 'User', JSON.stringify(data_json));
  res.json({ id: result.lastInsertRowid });
});

// Get KPIs (T2L, ADR)
app.get('/api/kpis', (req, res) => {
  const totalVehicles = db.prepare('SELECT COUNT(*) as count FROM vehicles').get().count;

  // ADR: average days in recon (excludes In Transit)
  const adr = db.prepare(`
    SELECT AVG(
      CASE WHEN frontline_date IS NOT NULL
        THEN julianday(frontline_date) - julianday(recon_start_date)
        WHEN recon_start_date IS NOT NULL
        THEN julianday('now') - julianday(recon_start_date)
        ELSE NULL END
    ) as avg_days
    FROM vehicles
    WHERE recon_start_date IS NOT NULL
  `).get();

  // T2L: average time to line (includes In Transit)
  const t2l = db.prepare(`
    SELECT AVG(
      CASE WHEN frontline_date IS NOT NULL
        THEN julianday(frontline_date) - julianday(acquired_date)
        WHEN acquired_date IS NOT NULL
        THEN julianday('now') - julianday(acquired_date)
        ELSE NULL END
    ) as avg_days
    FROM vehicles
    WHERE acquired_date IS NOT NULL
  `).get();

  const inRecon = db.prepare(`
    SELECT COUNT(*) as count FROM vehicles v
    JOIN recon_steps rs ON rs.id = v.current_step_id
    WHERE rs.is_transit_step = 0 AND v.frontline_date IS NULL
  `).get().count;

  res.json({
    total_vehicles: totalVehicles,
    adr: adr.avg_days ? Math.round(adr.avg_days * 10) / 10 : 0,
    t2l: t2l.avg_days ? Math.round(t2l.avg_days * 10) / 10 : 0,
    in_recon: inRecon,
  });
});

// Update vehicle scores
app.patch('/api/vehicles/:id/scores', (req, res) => {
  const { sellable_score, detail_score, condition_score } = req.body;
  db.prepare(`
    UPDATE vehicles SET sellable_score = ?, detail_score = ?, condition_score = ? WHERE id = ?
  `).run(sellable_score, detail_score, condition_score, req.params.id);
  res.json({ success: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Recon API running on port ${PORT}`));
