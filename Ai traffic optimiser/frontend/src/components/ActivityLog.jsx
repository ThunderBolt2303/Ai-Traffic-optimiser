import React from 'react';

const ActivityLog = ({ logs }) => {
  return (
    <div className="control-panel activity-log-panel">
      <h2 style={{ color: '#39ff14', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>📊</span> ACTIVITY LOG
      </h2>
      
      <div className="log-container">
        {(!logs || logs.length === 0) ? (
          <div className="log-entry">Waiting for system events...</div>
        ) : (
          logs.map((log, idx) => (
            <div key={idx} className="log-entry">
              <span className="log-time">{log.time}</span> <span className="log-msg">{log.msg}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityLog;
