import React from 'react';

const DashboardControls = ({ state, onAction }) => {
  const setScenario = async (scenario) => {
    try {
      await fetch('http://localhost:8001/api/scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario })
      });
      onAction(); // Trigger immediate update
    } catch (e) {
      console.error(e);
    }
  };

  const setEmergency = async (lane) => {
    try {
      await fetch('http://localhost:8001/api/emergency', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lane })
      });
      onAction();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="dashboard-controls">
      <div className="control-panel">
        <h2>Traffic Scenarios</h2>
        <div className="scenario-buttons">
          <button 
            className={`btn ${state.scenario === 'NORMAL' ? 'active' : ''}`}
            onClick={() => setScenario('NORMAL')}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', position: 'relative' }}
          >
            <div>Normal Flow</div>
            <div style={{ fontSize: '9px', color: '#888', marginTop: '4px', textTransform: 'none' }}>Balanced distribution</div>
            {state.scenario === 'NORMAL' && <span style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--neon-blue)' }}>●</span>}
          </button>
          
          <button 
            className={`btn ${state.scenario === 'RUSH_HOUR' ? 'active' : ''}`}
            onClick={() => setScenario('RUSH_HOUR')}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', position: 'relative' }}
          >
            <div>Rush Hour</div>
            <div style={{ fontSize: '9px', color: '#888', marginTop: '4px', textTransform: 'none' }}>High density traffic all lanes</div>
            {state.scenario === 'RUSH_HOUR' && <span style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--neon-blue)' }}>●</span>}
          </button>

          <button 
            className={`btn ${state.scenario === 'UNEVEN_LOAD' ? 'active' : ''}`}
            onClick={() => setScenario('UNEVEN_LOAD')}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', position: 'relative' }}
          >
            <div>Uneven Load (N/S Heavy)</div>
            <div style={{ fontSize: '9px', color: '#888', marginTop: '4px', textTransform: 'none' }}>N/S arrival rate 90%</div>
            {state.scenario === 'UNEVEN_LOAD' && <span style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--neon-blue)' }}>●</span>}
          </button>
        </div>
      </div>

      <div className="control-panel" style={{ borderColor: 'rgba(255,0,60,0.3)', boxShadow: 'inset 0 0 10px rgba(255,0,60,0.05)' }}>
        <h2 style={{ color: 'var(--neon-red)' }}>Emergency Override</h2>
        <div className="scenario-buttons" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          
          <button 
            className={`btn btn-emergency ${state.emergency_override === 'N' ? 'override-active' : ''}`} 
            onClick={() => setEmergency('N')}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
          >
            <div>North Green</div>
            <div style={{ fontSize: '9px', opacity: 0.8, marginTop: '2px', color: '#fff' }}>Queue: {state.queues.N}</div>
          </button>
          
          <button 
            className={`btn btn-emergency ${state.emergency_override === 'S' ? 'override-active' : ''}`} 
            onClick={() => setEmergency('S')}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
          >
            <div>South Green</div>
            <div style={{ fontSize: '9px', opacity: 0.8, marginTop: '2px', color: '#fff' }}>Queue: {state.queues.S}</div>
          </button>
          
          <button 
            className={`btn btn-emergency ${state.emergency_override === 'E' ? 'override-active' : ''}`} 
            onClick={() => setEmergency('E')}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
          >
            <div>East Green</div>
            <div style={{ fontSize: '9px', opacity: 0.8, marginTop: '2px', color: '#fff' }}>Queue: {state.queues.E}</div>
          </button>
          
          <button 
            className={`btn btn-emergency ${state.emergency_override === 'W' ? 'override-active' : ''}`} 
            onClick={() => setEmergency('W')}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
          >
            <div>West Green</div>
            <div style={{ fontSize: '9px', opacity: 0.8, marginTop: '2px', color: '#fff' }}>Queue: {state.queues.W}</div>
          </button>
          
        </div>
      </div>

      <div className="control-panel">
        <h2>System Status</h2>
        <div style={{fontSize: '12px', lineHeight: '1.8', color: '#ccc', fontFamily: 'monospace'}}>
          <div>Current Phase: <strong style={{color: 'var(--neon-blue)', fontSize: '14px'}}>{state.phase}</strong></div>
          <div>Time in Phase: <strong style={{color: 'white'}}>{state.time_in_phase}s</strong></div>
          <div>Pending Override: <strong style={{color: state.emergency_override ? 'var(--neon-red)' : 'white'}}>
            {state.emergency_override ? `Lane ${state.emergency_override}` : 'None'}
          </strong></div>
          <div style={{marginTop: '10px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.1)'}}>
            Queues:
            <div>N: {state.queues.N} | S: {state.queues.S} | E: {state.queues.E} | W: {state.queues.W}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardControls;
