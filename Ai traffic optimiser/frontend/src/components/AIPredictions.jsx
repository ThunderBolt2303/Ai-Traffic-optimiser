import React from 'react';

const AIPredictions = ({ predictions }) => {
  return (
    <div className="control-panel ai-predictions">
      <h2 style={{ color: '#39ff14', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>🔮</span> AI PREDICTIONS
      </h2>
      
      <div className="predictions-box">
        <h3 className="predictions-subtitle">Next 15 Minutes</h3>
        
        <div className="prediction-row">
          <span>Peak Time Forecast</span>
          <span className="prediction-value">{predictions?.peak_forecast || 'Calculating...'}</span>
        </div>
        
        <div className="prediction-row">
          <span>Congestion Risk</span>
          <span className="prediction-value">{predictions?.congestion_risk || 'Calculating...'}</span>
        </div>
        
        <div className="prediction-row">
          <span>Optimal Route</span>
          <span className="prediction-value">{predictions?.optimal_route || 'Calculating...'}</span>
        </div>
      </div>
    </div>
  );
};

export default AIPredictions;
