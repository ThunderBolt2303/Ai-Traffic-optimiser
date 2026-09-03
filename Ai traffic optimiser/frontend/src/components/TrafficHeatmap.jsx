import React from 'react';

const TrafficHeatmap = ({ queues }) => {
  const MAX_Q = 15;
  
  const getHeatColor = (q) => {
    const intensity = Math.min(q / MAX_Q, 1);
    if (intensity < 0.2) return 'rgba(57, 255, 20, 0.4)'; // Green-ish
    if (intensity < 0.6) return 'rgba(252, 238, 10, 0.5)'; // Yellow/Orange
    return 'rgba(255, 0, 60, 0.6)'; // Red
  };

  const getHeatStyle = (q, direction) => {
    const base = {
      position: 'absolute',
      background: getHeatColor(q),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontWeight: 'bold',
      fontFamily: 'serif',
      boxShadow: `0 0 10px ${getHeatColor(q)}`,
      transition: 'all 0.5s ease',
      borderRadius: '2px',
      zIndex: 10
    };
    
    if (direction === 'N') return { ...base, top: '5%', left: '42%', width: '16%', height: '35%' };
    if (direction === 'S') return { ...base, bottom: '5%', left: '42%', width: '16%', height: '35%' };
    if (direction === 'E') return { ...base, top: '42%', right: '5%', width: '35%', height: '16%' };
    if (direction === 'W') return { ...base, top: '42%', left: '5%', width: '35%', height: '16%' };
  };

  return (
    <div className="control-panel heatmap-panel">
      <h2 style={{ color: '#00f3ff', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>🔥</span> TRAFFIC HEATMAP
      </h2>
      
      <div className="heatmap-container" style={{ position: 'relative', width: '100%', height: '200px', background: '#0a0a0f', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
        {/* Road Backgrounds */}
        <div style={{ position: 'absolute', top: '0', bottom: '0', left: '35%', right: '35%', background: '#1a1a24' }}></div>
        <div style={{ position: 'absolute', left: '0', right: '0', top: '35%', bottom: '35%', background: '#1a1a24' }}></div>
        
        {/* Heat blocks */}
        <div style={getHeatStyle(queues.N, 'N')}>N</div>
        <div style={getHeatStyle(queues.S, 'S')}>S</div>
        <div style={getHeatStyle(queues.E, 'E')}>E</div>
        <div style={getHeatStyle(queues.W, 'W')}>W</div>
      </div>
    </div>
  );
};

export default TrafficHeatmap;
