const API_BASE = '/api';

async function fetchJson(url, options) {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  getSteps: () => fetchJson('/steps'),
  getVehicles: (stepId, search) => {
    const params = new URLSearchParams();
    if (stepId) params.set('step_id', stepId);
    if (search) params.set('search', search);
    return fetchJson(`/vehicles?${params}`);
  },
  getVehicle: (id) => fetchJson(`/vehicles/${id}`),
  moveVehicle: (id, stepId, movedBy) =>
    fetchJson(`/vehicles/${id}/move`, { method: 'POST', body: JSON.stringify({ step_id: stepId, moved_by: movedBy }) }),
  addWorkItem: (id, data) =>
    fetchJson(`/vehicles/${id}/work-items`, { method: 'POST', body: JSON.stringify(data) }),
  updateWorkItem: (id, data) =>
    fetchJson(`/work-items/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  addNote: (id, content, createdBy) =>
    fetchJson(`/vehicles/${id}/notes`, { method: 'POST', body: JSON.stringify({ content, created_by: createdBy }) }),
  addArbitration: (id, data) =>
    fetchJson(`/vehicles/${id}/arbitrations`, { method: 'POST', body: JSON.stringify(data) }),
  getArbitrations: () => fetchJson('/arbitrations'),
  getFormTemplates: () => fetchJson('/form-templates'),
  submitForm: (id, templateId, data, submittedBy) =>
    fetchJson(`/vehicles/${id}/forms`, { method: 'POST', body: JSON.stringify({ form_template_id: templateId, data_json: data, submitted_by: submittedBy }) }),
  getKpis: () => fetchJson('/kpis'),
  updateScores: (id, scores) =>
    fetchJson(`/vehicles/${id}/scores`, { method: 'PATCH', body: JSON.stringify(scores) }),
};
