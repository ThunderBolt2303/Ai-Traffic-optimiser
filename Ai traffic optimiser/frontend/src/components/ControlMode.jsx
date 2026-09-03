import React from 'react';

const ControlMode = ({ state, onModeChange, onSpeedChange }) => {
  return (
    <div className="control-panel control-mode-panel">
      <h2 style={{ color: '#00f3ff', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>⚙️</span> CONTROL MODE
      </h2>
      
      <div className="mode-toggles">
        <button 
          className={`mode-btn ${state.control_mode === 'AI' ? 'active-ai' : ''}`}
          onClick={() => onModeChange('AI')}
        >
          AI Mode
        </button>
        <button 
          className={`mode-btn ${state.control_mode === 'Manual' ? 'active-manual' : ''}`}
          onClick={() => onModeChange('Manual')}
        >
          Manual
        </button>
      </div>

      <div className="weather-widget">
        <span className="weather-icon">☀️</span>
        <div className="weather-info">
          <span className="temp">28°C</span>
          <span className="condition">Clear Sky</span>
        </div>
      </div>

      <div className="ai-status-widget">
        <div className="ai-status-header">
          <div className={`status-dot ${state.control_mode === 'AI' ? 'active' : 'inactive'}`}></div>
          <span style={{color: '#00f3ff', fontWeight: 'bold'}}>{state.control_mode === 'AI' ? 'AI Model: Active' : 'AI Model: Disabled'}</span>
        </div>
        <div className="ai-status-desc">
          {state.control_mode === 'AI' 
            ? 'Real-time traffic analysis in progress' 
            : 'Manual override engaged. AI suspended.'}
        </div>
      </div>

      <div className="speed-control">
        <div className="speed-header">
          <span>Traffic Flow Speed</span>
          <span>{state.flow_speed}x</span>
        </div>
        <input 
          type="range" 
          min="1" 
          max="3" 
          step="0.5" 
          value={state.flow_speed} 
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="speed-slider"
        />
      </div>

      <div className="stats-row">
        <div className="stat-box">
          <span className="stat-val" style={{color: '#00f3ff'}}>{state.total_passed}</span>
          <span className="stat-lbl">Total Vehicles</span>
        </div>
        <div className="stat-box">
          <span className="stat-val" style={{color: '#39ff14'}}>{state.avg_wait_time}s</span>
          <span className="stat-lbl">Avg Wait Time</span>
        </div>
      </div>
    </div>
  );
};

export default ControlMode;
