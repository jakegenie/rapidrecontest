import { useState, useEffect } from 'react';
import { api } from '../utils/api';
import './StepSidebar.css';

export default function StepSidebar({ selectedStepId, onStepSelect }) {
  const [steps, setSteps] = useState([]);

  useEffect(() => {
    api.getSteps().then(setSteps).catch(console.error);
    const interval = setInterval(() => {
      api.getSteps().then(setSteps).catch(console.error);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const totalCount = steps.reduce((sum, s) => sum + s.vehicle_count, 0);
  const totalOver = steps.reduce((sum, s) => sum + (s.over_goal_count || 0), 0);
  const totalCritical = steps.reduce((sum, s) => sum + (s.critical_count || 0), 0);

  return (
    <div className="step-sidebar">
      <div className="step-sidebar-header">
        <span className="sidebar-icon" title="Warning vehicles">&#9888;</span>
        <span className="sidebar-icon" title="Critical vehicles">&#9888;</span>
        <span className="sidebar-col-header">DIS</span>
      </div>
      <div
        className={`step-row ${!selectedStepId ? 'active' : ''}`}
        onClick={() => onStepSelect(null)}
      >
        <span className="step-num">0.</span>
        <span className="step-name all">ALL</span>
        <span className="step-count">{totalCount}</span>
        <span className="step-over">{totalOver || ''}</span>
        <span className="step-critical">{totalCritical || ''}</span>
      </div>
      {steps.map((step, idx) => (
        <div
          key={step.id}
          className={`step-row ${selectedStepId === step.id ? 'active' : ''}`}
          onClick={() => onStepSelect(step.id)}
        >
          <span className="step-num">{idx + 1}.</span>
          <span className={`step-name ${step.is_transit_step ? 'transit' : ''}`}>
            {step.name}
          </span>
          <span className="step-count">{step.vehicle_count || ''}</span>
          <span className="step-over">{step.over_goal_count || ''}</span>
          <span className="step-critical">{step.critical_count || ''}</span>
        </div>
      ))}
    </div>
  );
}
