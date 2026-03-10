export function formatDIS(hoursInStep) {
  if (!hoursInStep && hoursInStep !== 0) return '—';
  const days = Math.floor(hoursInStep / 24);
  const hours = Math.round(hoursInStep % 24);
  if (days > 0) return `${days}d ${hours}h`;
  return `${hours}h`;
}

export function formatDIR(daysInRecon) {
  if (!daysInRecon && daysInRecon !== 0) return '—';
  const days = Math.floor(daysInRecon);
  const hours = Math.round((daysInRecon - days) * 24);
  if (days > 0) return `${days}d ${hours}h`;
  return `${hours}h`;
}

export function getDISColor(hoursInStep, goalHours = 24) {
  if (!hoursInStep) return '';
  if (hoursInStep >= goalHours * 2) return 'dis-critical';
  if (hoursInStep >= goalHours) return 'dis-warning';
  return '';
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: '2-digit' });
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true
  });
}
