const db = require('./database');

// Clear existing data and reset auto-increment
db.exec(`
  DELETE FROM vendor_messages;
  DELETE FROM appraisal_info;
  DELETE FROM notes;
  DELETE FROM arbitrations;
  DELETE FROM photos;
  DELETE FROM work_items;
  DELETE FROM form_submissions;
  DELETE FROM form_templates;
  DELETE FROM vehicle_timeline;
  DELETE FROM vehicles;
  DELETE FROM recon_steps;
  DELETE FROM sqlite_sequence;
`);

// Insert all 44 workflow steps matching INDYAUTOMAN's process
const steps = [
  { name: 'In Transit', order: 1, is_transit: 1, color: '#EF4444' },
  { name: 'Check In', order: 2, is_first_recon: 1, color: '#F97316' },
  { name: 'Mech Inspection', order: 3, color: '#EAB308' },
  { name: 'Parts Estimate', order: 4, color: '#84CC16' },
  { name: 'Approval', order: 5, color: '#22C55E' },
  { name: 'Parts Hold', order: 6, color: '#14B8A6' },
  { name: 'Repair Dispatch', order: 7, color: '#06B6D4' },
  { name: 'Tech - Mike D', order: 8, color: '#3B82F6' },
  { name: 'Tech - Mark', order: 9, color: '#3B82F6' },
  { name: 'Tech - Zach', order: 10, color: '#3B82F6' },
  { name: 'Tech - Anthony', order: 11, color: '#3B82F6' },
  { name: 'Tech - Jim', order: 12, color: '#3B82F6' },
  { name: 'Tech - Erin', order: 13, color: '#3B82F6' },
  { name: 'Tech - Jordan', order: 14, color: '#3B82F6' },
  { name: 'Tech - Jacob', order: 15, color: '#3B82F6' },
  { name: 'Tech - Josh', order: 16, color: '#3B82F6' },
  { name: 'Repair Closeout', order: 17, color: '#8B5CF6' },
  { name: 'Quality Check', order: 18, color: '#A855F7' },
  { name: 'Transport 1 - 2', order: 19, color: '#D946EF' },
  { name: 'Transport 2 - 1', order: 20, color: '#D946EF' },
  { name: 'Off-Site Stbt/3rd PT', order: 21, color: '#EC4899' },
  { name: 'Arbitration', order: 22, color: '#F43F5E' },
  { name: 'Arbitration Offsite', order: 23, color: '#F43F5E' },
  { name: 'Recon Dispatch', order: 24, color: '#06B6D4' },
  { name: 'Performance Paint', order: 25, color: '#0EA5E9' },
  { name: 'HR Auto Body', order: 26, color: '#0EA5E9' },
  { name: 'Body Shop - Other', order: 27, color: '#0EA5E9' },
  { name: 'Recon Sublet', order: 28, color: '#6366F1' },
  { name: 'Detail - Dispatch', order: 29, color: '#8B5CF6' },
  { name: 'Detail - Orlando', order: 30, color: '#8B5CF6' },
  { name: 'Detail - Carlos', order: 31, color: '#8B5CF6' },
  { name: 'Detail - Javier', order: 32, color: '#8B5CF6' },
  { name: 'Detail - Alex', order: 33, color: '#8B5CF6' },
  { name: 'Detail - Elfego', order: 34, color: '#8B5CF6' },
  { name: 'Sublet Detail', order: 35, color: '#A855F7' },
  { name: 'Final Photo', order: 36, is_last_recon: 1, color: '#D946EF' },
  { name: 'Frontline Audit', order: 37, color: '#EC4899' },
  { name: 'Frontline 1', order: 38, color: '#10B981' },
  { name: 'Frontline 2', order: 39, color: '#10B981' },
  { name: 'Lot Walk', order: 40, color: '#6B7280' },
  { name: 'Sales Holding', order: 41, color: '#F59E0B' },
  { name: 'Quality Review', order: 42, color: '#EF4444' },
  { name: 'Wholesale (1)', order: 43, color: '#6B7280' },
  { name: 'Wholesale (Bad Buy)', order: 44, color: '#6B7280' },
];

const insertStep = db.prepare(`
  INSERT INTO recon_steps (name, display_order, is_first_recon_step, is_last_recon_step, is_transit_step, color)
  VALUES (?, ?, ?, ?, ?, ?)
`);

for (const s of steps) {
  insertStep.run(s.name, s.order, s.is_first_recon || 0, s.is_last_recon || 0, s.is_transit || 0, s.color);
}

// Insert sample vehicles spread across steps
const vehicles = [
  {
    vin: '1N4BL4CV9KC145892', stock: 'SR3322', year: 2019, make: 'Nissan', model: 'Altima 2.5 SR',
    trim: '2.5 SR', body: '4D Sedan', ext_color: 'Gun Metallic', int_color: 'Sport',
    mileage: 90560, price: null, transmission: 'CVT with Xtronic', engine: '2.5',
    type: 'Used', step_id: 1, acquired: '2026-03-09', recon_start: null,
    dms_status: 'R', recalls: 1, business_unit: 'MP12704',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: '5UXTR9C56JLC75688', stock: 'SZ44912', year: 2018, make: 'BMW', model: 'X3 xDrive30i',
    trim: 'xDrive30i', body: 'SUV', ext_color: 'White Metallic', int_color: 'Black',
    mileage: 96269, price: 18500, transmission: 'Automatic', engine: '2.0T',
    type: 'Used', step_id: 1, acquired: '2026-03-08', recon_start: null,
    dms_status: 'R', recalls: 1, business_unit: 'MP12680',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: '3GCPWCED8LG414329', stock: 'SR3309', year: 2020, make: 'Chevrolet', model: 'Silverado 1500 LT',
    trim: 'LT', body: 'Crew Cab', ext_color: 'Satin Steel Metallic', int_color: 'Jet Black',
    mileage: 81926, price: 28900, transmission: 'Automatic', engine: '5.3L V8',
    type: 'Used', step_id: 1, acquired: '2026-02-24', recon_start: null,
    dms_status: 'R', recalls: 5, business_unit: 'MP12650',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: '1FT8W3BT4NEC91882', stock: 'SS1515', year: 2022, make: 'Ford', model: 'F-350SD XL',
    trim: 'XL', body: 'Crew Cab', ext_color: 'Oxford White', int_color: 'Medium Earth Gray',
    mileage: 86234, price: 38500, transmission: 'Automatic', engine: '6.7L V8 Diesel',
    type: 'Used', step_id: 1, acquired: '2026-02-22', recon_start: null,
    dms_status: 'R', recalls: 3, business_unit: 'MP12645',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: '3VWD87AJ1JM262388', stock: 'SR3318', year: 2018, make: 'Volkswagen', model: 'Jetta',
    trim: 'S', body: '4D Sedan', ext_color: 'Pure White', int_color: 'Titan Black',
    mileage: 68515, price: 12500, transmission: 'Automatic', engine: '1.4T',
    type: 'Used', step_id: 1, acquired: '2026-02-24', recon_start: null,
    dms_status: 'R', recalls: 4, business_unit: 'MP12648',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: '3C6TRVDG5KE123456', stock: 'SR3319', year: 2019, make: 'Ram', model: 'ProMaster 3500',
    trim: 'High Roof', body: 'Cargo Van', ext_color: 'Bright White', int_color: 'Gray',
    mileage: 72000, price: 29000, transmission: 'Automatic', engine: '3.6L V6',
    type: 'Used', step_id: 1, acquired: '2026-02-24', recon_start: null,
    dms_status: 'R', recalls: 4, business_unit: 'MP12649',
    retail_image: '/images/placeholder-car.jpg'
  },
  // Vehicles in other steps
  {
    vin: '2T1BURHE5KC234567', stock: 'SR3280', year: 2021, make: 'Toyota', model: 'Corolla LE',
    trim: 'LE', body: '4D Sedan', ext_color: 'Celestite Gray', int_color: 'Black',
    mileage: 35000, price: 19500, transmission: 'CVT', engine: '1.8L',
    type: 'Used', step_id: 2, acquired: '2026-03-07', recon_start: '2026-03-08',
    dms_status: 'R', recalls: 0, business_unit: 'MP12700',
    retail_image: '/images/placeholder-car.jpg', sellable: 2, detail: null, condition: null
  },
  {
    vin: 'WBA8E9C50GK345678', stock: 'SR3281', year: 2016, make: 'BMW', model: '328i',
    trim: '328i', body: '4D Sedan', ext_color: 'Alpine White', int_color: 'Black',
    mileage: 78000, price: 16000, transmission: 'Automatic', engine: '2.0T',
    type: 'Used', step_id: 2, acquired: '2026-03-07', recon_start: '2026-03-08',
    dms_status: 'R', recalls: 2, business_unit: 'MP12701',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: '1HGBH41JXMN456789', stock: 'SR3250', year: 2021, make: 'Honda', model: 'Civic EX',
    trim: 'EX', body: '4D Sedan', ext_color: 'Sonic Gray Pearl', int_color: 'Black',
    mileage: 42000, price: 22000, transmission: 'CVT', engine: '1.5T',
    type: 'Used', step_id: 3, acquired: '2026-03-05', recon_start: '2026-03-06',
    dms_status: 'R', recalls: 0, business_unit: 'MP12690',
    retail_image: '/images/placeholder-car.jpg', sellable: 1
  },
  {
    vin: '5YJ3E1EA1NF567890', stock: 'SR3251', year: 2022, make: 'Tesla', model: 'Model 3',
    trim: 'Long Range', body: '4D Sedan', ext_color: 'Midnight Silver', int_color: 'Black',
    mileage: 25000, price: 32000, transmission: 'Electric', engine: 'Dual Motor',
    type: 'Used', step_id: 3, acquired: '2026-03-04', recon_start: '2026-03-05',
    dms_status: 'R', recalls: 1, business_unit: 'MP12685',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: '1G1YY22G965678901', stock: 'SR3200', year: 2020, make: 'Chevrolet', model: 'Corvette',
    trim: 'Stingray', body: '2D Coupe', ext_color: 'Torch Red', int_color: 'Jet Black',
    mileage: 18000, price: 55000, transmission: 'Automatic', engine: '6.2L V8',
    type: 'Used', step_id: 5, acquired: '2026-03-01', recon_start: '2026-03-02',
    dms_status: 'R', recalls: 0, business_unit: 'MP12670',
    retail_image: '/images/placeholder-car.jpg', sellable: 3
  },
  {
    vin: '2C3CDXCT4NH789012', stock: 'SR3201', year: 2022, make: 'Dodge', model: 'Charger R/T',
    trim: 'R/T', body: '4D Sedan', ext_color: 'Pitch Black', int_color: 'Black',
    mileage: 30000, price: 35000, transmission: 'Automatic', engine: '5.7L HEMI V8',
    type: 'Used', step_id: 5, acquired: '2026-02-28', recon_start: '2026-03-01',
    dms_status: 'R', recalls: 0, business_unit: 'MP12665',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: 'JN1TBNT30Z0890123', stock: 'SR3150', year: 2023, make: 'Nissan', model: 'Rogue SV',
    trim: 'SV', body: 'SUV', ext_color: 'Super Black', int_color: 'Charcoal',
    mileage: 15000, price: 27000, transmission: 'CVT', engine: '1.5T',
    type: 'Used', step_id: 7, acquired: '2026-02-25', recon_start: '2026-02-26',
    dms_status: 'R', recalls: 1, business_unit: 'MP12655',
    retail_image: '/images/placeholder-car.jpg', sellable: 2
  },
  {
    vin: '3FA6P0H76HR901234', stock: 'SR3100', year: 2017, make: 'Ford', model: 'Fusion SE',
    trim: 'SE', body: '4D Sedan', ext_color: 'Ingot Silver', int_color: 'Ebony',
    mileage: 85000, price: 12000, transmission: 'Automatic', engine: '2.5L',
    type: 'Used', step_id: 8, acquired: '2026-02-22', recon_start: '2026-02-23',
    dms_status: 'R', recalls: 2, business_unit: 'MP12640',
    retail_image: '/images/placeholder-car.jpg', sellable: 1
  },
  {
    vin: 'WDDZF4KB5KA012345', stock: 'SR3060', year: 2019, make: 'Mercedes-Benz', model: 'E 300',
    trim: 'E 300', body: '4D Sedan', ext_color: 'Selenite Grey', int_color: 'Macchiato Beige',
    mileage: 52000, price: 32000, transmission: 'Automatic', engine: '2.0T',
    type: 'Used', step_id: 11, acquired: '2026-02-18', recon_start: '2026-02-19',
    dms_status: 'R', recalls: 0, business_unit: 'MP12620',
    retail_image: '/images/placeholder-car.jpg'
  },
  {
    vin: 'JTDKN3DU5A0123456', stock: 'SR3010', year: 2020, make: 'Toyota', model: 'Prius LE',
    trim: 'LE', body: '5D Hatchback', ext_color: 'Sea Glass Pearl', int_color: 'Black',
    mileage: 60000, price: 20000, transmission: 'CVT', engine: '1.8L Hybrid',
    type: 'Used', step_id: 17, acquired: '2026-02-15', recon_start: '2026-02-16',
    dms_status: 'R', recalls: 0, business_unit: 'MP12600',
    retail_image: '/images/placeholder-car.jpg', sellable: 2, detail: 3, condition: 2
  },
  {
    vin: '1C4RJFBG5LC234567', stock: 'SR2980', year: 2020, make: 'Jeep', model: 'Grand Cherokee Limited',
    trim: 'Limited', body: 'SUV', ext_color: 'Diamond Black', int_color: 'Light Frost Beige',
    mileage: 45000, price: 29000, transmission: 'Automatic', engine: '3.6L V6',
    type: 'Used', step_id: 18, acquired: '2026-02-14', recon_start: '2026-02-15',
    dms_status: 'R', recalls: 1, business_unit: 'MP12595',
    retail_image: '/images/placeholder-car.jpg', sellable: 3, detail: 4, condition: 3
  },
  {
    vin: '5TDJZRFH1KS345678', stock: 'SR2950', year: 2019, make: 'Toyota', model: 'Highlander XLE',
    trim: 'XLE', body: 'SUV', ext_color: 'Predawn Gray Mica', int_color: 'Almond',
    mileage: 55000, price: 28000, transmission: 'Automatic', engine: '3.5L V6',
    type: 'Used', step_id: 24, acquired: '2026-02-10', recon_start: '2026-02-11',
    dms_status: 'R', recalls: 0, business_unit: 'MP12580',
    retail_image: '/images/placeholder-car.jpg', sellable: 2, detail: 3
  },
  {
    vin: '1FAHP3F2XCL456789', stock: 'SR2900', year: 2020, make: 'Ford', model: 'Focus SE',
    trim: 'SE', body: '4D Sedan', ext_color: 'Velocity Blue', int_color: 'Charcoal Black',
    mileage: 50000, price: 14000, transmission: 'Automatic', engine: '2.0L',
    type: 'Used', step_id: 29, acquired: '2026-02-05', recon_start: '2026-02-06',
    dms_status: 'R', recalls: 0, business_unit: 'MP12560',
    retail_image: '/images/placeholder-car.jpg', sellable: 2, detail: 4, condition: 3
  },
  {
    vin: 'KNMAT2MTXKP567890', stock: 'SR2850', year: 2019, make: 'Nissan', model: 'Rogue Sport S',
    trim: 'S', body: 'SUV', ext_color: 'Monarch Orange', int_color: 'Charcoal',
    mileage: 48000, price: 17500, transmission: 'CVT', engine: '2.0L',
    type: 'Used', step_id: 36, acquired: '2026-01-28', recon_start: '2026-01-29',
    dms_status: 'R', recalls: 0, business_unit: 'MP12540',
    retail_image: '/images/placeholder-car.jpg', sellable: 3, detail: 4, condition: 4
  },
  {
    vin: '3GNKBKRS2MS678901', stock: 'SR2800', year: 2021, make: 'Chevrolet', model: 'Equinox LT',
    trim: 'LT', body: 'SUV', ext_color: 'Summit White', int_color: 'Jet Black',
    mileage: 38000, price: 23000, transmission: 'Automatic', engine: '1.5T',
    type: 'Used', step_id: 37, acquired: '2026-01-25', recon_start: '2026-01-26',
    dms_status: 'R', recalls: 0, business_unit: 'MP12530',
    retail_image: '/images/placeholder-car.jpg', sellable: 4, detail: 5, condition: 4
  },
  // Frontline vehicles
  {
    vin: '2HGFC2F59MH789012', stock: 'SR2750', year: 2021, make: 'Honda', model: 'Civic Sport',
    trim: 'Sport', body: '4D Sedan', ext_color: 'Rallye Red', int_color: 'Black',
    mileage: 28000, price: 24000, transmission: 'CVT', engine: '2.0L',
    type: 'Used', step_id: 38, acquired: '2026-01-20', recon_start: '2026-01-21',
    dms_status: 'R', recalls: 0, business_unit: 'MP12510',
    retail_image: '/images/placeholder-car.jpg', sellable: 4, detail: 5, condition: 5
  },
  {
    vin: 'WAUENAF42JA890123', stock: 'SR2700', year: 2018, make: 'Audi', model: 'A4 Premium',
    trim: 'Premium', body: '4D Sedan', ext_color: 'Glacier White', int_color: 'Atlas Beige',
    mileage: 62000, price: 21000, transmission: 'Automatic', engine: '2.0T',
    type: 'Used', step_id: 38, acquired: '2026-01-18', recon_start: '2026-01-19',
    dms_status: 'R', recalls: 1, business_unit: 'MP12500',
    retail_image: '/images/placeholder-car.jpg', sellable: 3, detail: 4, condition: 4
  },
  {
    vin: '5YFBURHE2KP901234', stock: 'SR2650', year: 2019, make: 'Toyota', model: 'Corolla SE',
    trim: 'SE', body: '4D Sedan', ext_color: 'Blue Crush', int_color: 'Black',
    mileage: 45000, price: 17000, transmission: 'CVT', engine: '2.0L',
    type: 'Used', step_id: 41, acquired: '2026-01-15', recon_start: '2026-01-16',
    dms_status: 'R', recalls: 0, business_unit: 'MP12490',
    retail_image: '/images/placeholder-car.jpg', sellable: 3, detail: 4, condition: 4
  },
];

const insertVehicle = db.prepare(`
  INSERT INTO vehicles (vin, stock_number, year, make, model, trim, body_style, exterior_color, interior_color,
    mileage, price, transmission, engine, vehicle_type, current_step_id, sellable_score, detail_score, condition_score,
    acquired_date, recon_start_date, dms_status, recalls, business_unit, retail_image_url)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const insertTimeline = db.prepare(`
  INSERT INTO vehicle_timeline (vehicle_id, step_id, moved_by, entered_at, exited_at)
  VALUES (?, ?, ?, ?, ?)
`);

const insertNote = db.prepare(`
  INSERT INTO notes (vehicle_id, content, created_by)
  VALUES (?, ?, ?)
`);

const insertAppraisal = db.prepare(`
  INSERT INTO appraisal_info (vehicle_id) VALUES (?)
`);

for (const v of vehicles) {
  const result = insertVehicle.run(
    v.vin, v.stock, v.year, v.make, v.model, v.trim, v.body, v.ext_color, v.int_color,
    v.mileage, v.price, v.transmission, v.engine, v.type, v.step_id,
    v.sellable || null, v.detail || null, v.condition || null,
    v.acquired, v.recon_start, v.dms_status, v.recalls, v.business_unit, v.retail_image
  );
  const vehicleId = result.lastInsertRowid;

  // Add timeline entry for current step
  insertTimeline.run(vehicleId, v.step_id, 'System', v.recon_start || v.acquired, null);

  // Add default notes template
  insertNote.run(vehicleId,
    `ARBITRATION DATE:\nMODIFICATIONS:\nSellable Rating:\nODOR:\nMi / KM Verified:\nDetail Rating:\nCondition Rating (Final Photo):\nFrontline Audit:`,
    'System'
  );

  // Add empty appraisal
  insertAppraisal.run(vehicleId);
}

// Add form templates
const insertForm = db.prepare(`
  INSERT INTO form_templates (name, form_type, fields_json, step_id) VALUES (?, ?, ?, ?)
`);

insertForm.run('Vehicle Daily Inspection (VDI)', 'intake', JSON.stringify({
  sections: [
    { title: 'Exterior', fields: [
      { name: 'body_damage', type: 'checkbox', label: 'Body Damage' },
      { name: 'paint_condition', type: 'select', label: 'Paint Condition', options: ['Good', 'Fair', 'Poor'] },
      { name: 'glass_condition', type: 'select', label: 'Glass Condition', options: ['Good', 'Cracked', 'Chipped'] },
      { name: 'tire_condition', type: 'select', label: 'Tire Condition', options: ['Good', 'Fair', 'Replace'] },
      { name: 'exterior_notes', type: 'textarea', label: 'Exterior Notes' },
    ]},
    { title: 'Interior', fields: [
      { name: 'seat_condition', type: 'select', label: 'Seat Condition', options: ['Good', 'Fair', 'Poor'] },
      { name: 'dashboard_condition', type: 'select', label: 'Dashboard', options: ['Good', 'Fair', 'Poor'] },
      { name: 'odor', type: 'select', label: 'Odor', options: ['None', 'Smoke', 'Pet', 'Other'] },
      { name: 'interior_notes', type: 'textarea', label: 'Interior Notes' },
    ]},
    { title: 'Sellable Assessment', fields: [
      { name: 'sellable_score', type: 'select', label: 'Sellable Score', options: ['1 - Sell As-Is', '2 - Minor Issues', '3 - Moderate', '4 - Needs Work', '5 - Major Recon'] },
      { name: 'sellable_notes', type: 'textarea', label: 'Sellable Score Justification' },
    ]},
  ]
}), 2);

insertForm.run('Mechanical Inspection', 'inspection', JSON.stringify({
  sections: [
    { title: 'Engine & Drivetrain', fields: [
      { name: 'engine_condition', type: 'select', label: 'Engine', options: ['Good', 'Fair', 'Needs Repair'] },
      { name: 'transmission_condition', type: 'select', label: 'Transmission', options: ['Good', 'Fair', 'Needs Repair'] },
      { name: 'brakes', type: 'select', label: 'Brakes', options: ['Good', 'Fair', 'Replace'] },
      { name: 'suspension', type: 'select', label: 'Suspension/Shocks', options: ['Good', 'Fair', 'Replace'] },
    ]},
    { title: 'Electrical', fields: [
      { name: 'battery', type: 'select', label: 'Battery', options: ['Good', 'Weak', 'Replace'] },
      { name: 'lights', type: 'checkbox', label: 'All Lights Working' },
      { name: 'ac_heat', type: 'select', label: 'A/C & Heat', options: ['Working', 'Weak', 'Not Working'] },
    ]},
    { title: 'Recommended Repairs', fields: [
      { name: 'repairs_needed', type: 'textarea', label: 'Repairs Needed' },
      { name: 'estimated_cost', type: 'number', label: 'Estimated Repair Cost' },
    ]},
  ]
}), 3);

insertForm.run('Detail Conditioning Rating', 'conditioning', JSON.stringify({
  sections: [
    { title: 'Conditioning Assessment', fields: [
      { name: 'detail_score', type: 'select', label: 'Detail Score', options: ['1 - Minimal', '2 - Light', '3 - Standard', '4 - Heavy', '5 - Full Recondition'] },
      { name: 'condition_score', type: 'select', label: 'Condition Score', options: ['1 - Excellent', '2 - Good', '3 - Fair', '4 - Below Average', '5 - Poor'] },
      { name: 'conditioning_notes', type: 'textarea', label: 'Notes' },
    ]},
  ]
}), 29);

// Add some work items for vehicles deeper in the process
const insertWorkItem = db.prepare(`
  INSERT INTO work_items (vehicle_id, step_id, description, category, phase, estimated_cost, approved_cost, status, created_by)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

// Vehicle 9 (Honda Civic in Mech Inspection)
insertWorkItem.run(9, 3, 'Replace front brake pads', 'Mechanical', 'Mech', 350, 350, 'approved', 'Tech - Mike D');
insertWorkItem.run(9, 3, 'Replace cabin air filter', 'Mechanical', 'Mech', 45, 45, 'approved', 'Tech - Mike D');

// Vehicle 14 (Ford Fusion with Tech)
insertWorkItem.run(14, 3, 'Replace rear shocks', 'Mechanical', 'Mech', 1800, null, 'declined', 'Tech - Mark');
insertWorkItem.run(14, 8, 'Oil change and filter', 'Mechanical', 'Mech', 85, 85, 'approved', 'Tech - Mike D');

// Vehicle 16 (Prius in Repair Closeout)
insertWorkItem.run(16, 3, 'Replace battery', 'Electrical', 'Mech', 280, 280, 'approved', 'Tech - Jim');
insertWorkItem.run(16, 29, 'Full interior detail', 'Detail', 'Detail', 250, 250, 'approved', 'Detail - Orlando');

// Add some arbitrations
const insertArb = db.prepare(`
  INSERT INTO arbitrations (vehicle_id, issue, notes, receivable_amount, age_days, status, created_by)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

insertArb.run(3, 'Undisclosed frame damage', 'Found during inspection - last day for ARB is 3/14 Manheim', 2500, 14, 'open', 'Manager');
insertArb.run(4, 'Transmission shudder at highway speed', 'Last day for ARB is 3/16 Manheim', 3200, 16, 'open', 'Manager');
insertArb.run(5, 'AC compressor failure', 'Last day for ARB is 3/25 ACV', 1200, 14, 'open', 'Manager');
insertArb.run(6, 'Coolant leak from radiator', 'Last day for ARB is 3/25 ACV', 800, 14, 'open', 'Manager');

console.log('Database seeded successfully!');
console.log(`  ${steps.length} workflow steps`);
console.log(`  ${vehicles.length} vehicles`);
console.log(`  3 form templates`);
console.log(`  6 work items`);
console.log(`  4 arbitrations`);
