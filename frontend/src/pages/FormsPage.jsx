import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import './FormsPage.css';

export default function FormsPage() {
  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    api.getFormTemplates().then(setTemplates).catch(console.error);
  }, []);

  return (
    <div className="forms-page">
      <div className="forms-header">
        <h2 className="page-title">Forms</h2>
        <button className="btn btn-primary btn-sm">+ New Form Template</button>
      </div>

      <div className="forms-grid">
        {templates.map(t => {
          const fields = JSON.parse(t.fields_json);
          return (
            <div key={t.id} className="form-card">
              <div className="form-card-header">
                <h3 className="form-card-title">{t.name}</h3>
                <span className="badge badge-info">{t.form_type}</span>
              </div>
              <div className="form-card-body">
                {fields.sections?.map((section, si) => (
                  <div key={si} className="form-section-preview">
                    <h4 className="form-section-title">{section.title}</h4>
                    <ul className="form-field-list">
                      {section.fields?.map((field, fi) => (
                        <li key={fi} className="form-field-item">
                          <span className="field-type-badge">{field.type}</span>
                          {field.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="form-card-footer">
                <span className="form-step-link">
                  Step: {t.step_id ? `#${t.step_id}` : 'All'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
