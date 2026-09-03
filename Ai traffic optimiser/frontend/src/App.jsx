import { useEffect, useState } from 'react'
import IntersectionCanvas from './components/IntersectionCanvas'
import DashboardControls from './components/DashboardControls'
import AIPredictions from './components/AIPredictions'
import ActivityLog from './components/ActivityLog'
import ControlMode from './components/ControlMode'
import TrafficHeatmap from './components/TrafficHeatmap'

function App() {
  const [state, setState] = useState({
    phase: 'NS_GREEN',
    queues: { N: 0, S: 0, E: 0, W: 0 },
    scenario: 'NORMAL',
    total_passed: 0,
    co2_saved_kg: 0.0,
    emergency_override: null,
    time_in_phase: 0,
    logs: [],
    predictions: {},
    control_mode: 'AI',
    flow_speed: 1.0,
    avg_wait_time: 0.0
  })

  const [connected, setConnected] = useState(false)

  const fetchState = async () => {
    try {
      const res = await fetch('http://localhost:8001/api/state')
      if (res.ok) {
        const data = await res.json()
        setState(data)
        setConnected(true)
      } else {
        setConnected(false)
      }
    } catch (err) {
      setConnected(false)
    }
  }

  useEffect(() => {
    fetchState()
    const interval = setInterval(fetchState, 1000)
    return () => clearInterval(interval)
  }, [])

  const setMode = async (mode) => {
    await fetch('http://localhost:8001/api/mode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode })
    });
    fetchState();
  };

  const setSpeed = async (speed) => {
    await fetch('http://localhost:8001/api/speed', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ speed })
    });
    fetchState();
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="title-area">
          <h1>UrbanSync</h1>
          <p>AI Traffic Signal Optimiser</p>
        </div>
        
        <div className="metrics-container">
          <div className="metric-card">
            <span className="metric-value">{state.total_passed}</span>
            <span className="metric-label">Vehicles Passed</span>
          </div>
          <div className="metric-card">
            <span className="metric-value">{state.co2_saved_kg.toFixed(2)}kg</span>
            <span className="metric-label">CO2 Saved</span>
          </div>
          <div className="metric-card">
            <span className="metric-value" style={{color: connected ? 'var(--neon-green)' : 'var(--neon-red)'}}>
              {connected ? 'ONLINE' : 'OFFLINE'}
            </span>
            <span className="metric-label">System Status</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="left-sidebar">
          <ControlMode state={state} onModeChange={setMode} onSpeedChange={setSpeed} />
        </div>

        <div className="canvas-container">
          <div className="canvas-header">
            <span className="canvas-title">Intersection Drone View</span>
            <div className="live-indicator">
              <div className="live-dot"></div> LIVE
            </div>
          </div>
          <IntersectionCanvas state={state} />
        </div>
        
        <div className="right-sidebar">
          <DashboardControls state={state} onAction={fetchState} />
          <AIPredictions predictions={state.predictions} />
          <ActivityLog logs={state.logs} />
        </div>
      </main>
    </div>
  )
}

export default App
