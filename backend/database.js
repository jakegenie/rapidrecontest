const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'recon.db'));

db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS recon_steps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    display_order INTEGER NOT NULL,
    is_first_recon_step INTEGER DEFAULT 0,
    is_last_recon_step INTEGER DEFAULT 0,
    is_transit_step INTEGER DEFAULT 0,
    color TEXT DEFAULT '#6B7280',
    time_goal_hours INTEGER DEFAULT 24,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS vehicles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vin TEXT NOT NULL UNIQUE,
    stock_number TEXT,
    year INTEGER,
    make TEXT,
    model TEXT,
    trim TEXT,
    body_style TEXT,
    exterior_color TEXT,
    interior_color TEXT,
    mileage INTEGER,
    price REAL,
    transmission TEXT,
    engine TEXT,
    package TEXT,
    vehicle_type TEXT DEFAULT 'Used',
    current_step_id INTEGER REFERENCES recon_steps(id),
    sellable_score INTEGER,
    detail_score INTEGER,
    condition_score INTEGER,
    in_active_arbitration INTEGER DEFAULT 0,
    dms_status TEXT DEFAULT 'R',
    recalls INTEGER DEFAULT 0,
    acquired_date TEXT,
    recon_start_date TEXT,
    frontline_date TEXT,
    first_import TEXT,
    business_unit TEXT,
    qr_code TEXT,
    retail_image_url TEXT,
    in_dms INTEGER DEFAULT 1,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS vehicle_timeline (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
    step_id INTEGER NOT NULL REFERENCES recon_steps(id),
    moved_by TEXT,
    entered_at TEXT DEFAULT (datetime('now')),
    exited_at TEXT,
    notes TEXT
  );

  CREATE TABLE IF NOT EXISTS form_templates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    form_type TEXT NOT NULL,
    fields_json TEXT NOT NULL,
    step_id INTEGER REFERENCES recon_steps(id),
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS form_submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
    form_template_id INTEGER NOT NULL REFERENCES form_templates(id),
    submitted_by TEXT,
    data_json TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS work_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
    step_id INTEGER REFERENCES recon_steps(id),
    description TEXT NOT NULL,
    category TEXT,
    phase TEXT,
    estimated_cost REAL DEFAULT 0,
    approved_cost REAL,
    status TEXT DEFAULT 'recommended',
    declined_reason TEXT,
    approved_by TEXT,
    created_by TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
    photo_type TEXT NOT NULL CHECK(photo_type IN ('retail', 'recon', 'appraisal', 'damage')),
    url TEXT NOT NULL,
    caption TEXT,
    uploaded_by TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS arbitrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
    issue TEXT NOT NULL,
    notes TEXT,
    receivable_amount REAL,
    age_days INTEGER DEFAULT 0,
    status TEXT DEFAULT 'open',
    created_by TEXT,
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
    content TEXT NOT NULL,
    created_by TEXT,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS vendor_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id),
    vendor_name TEXT,
    message TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS appraisal_info (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicle_id INTEGER NOT NULL REFERENCES vehicles(id) UNIQUE,
    sales_person TEXT,
    appraiser TEXT,
    recon_estimate REAL,
    appraisal_note TEXT
  );
`);

module.exports = db;
