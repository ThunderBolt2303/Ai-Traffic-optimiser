import React, { useEffect, useRef } from 'react';

const IntersectionCanvas = ({ state }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas && canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        // Subtract header height (approx 50px)
        canvas.height = canvas.parentElement.clientHeight - 50; 
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    
    // Background
    ctx.clearRect(0, 0, w, h);
    
    // Roads
    ctx.fillStyle = 'rgba(15, 15, 20, 0.8)';
    ctx.fillRect(w/2 - 60, 0, 120, h); // Vertical road
    ctx.fillRect(0, h/2 - 60, w, 120); // Horizontal road
    
    // Intersection Box
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.1)';
    ctx.lineWidth = 1;
    ctx.strokeRect(w/2 - 60, h/2 - 60, 120, 120);
    
    // Emergency Highlight
    if (state.emergency_override) {
        ctx.fillStyle = 'rgba(255, 0, 60, 0.1)';
        ctx.fillRect(w/2 - 60, h/2 - 60, 120, 120);
        
        ctx.strokeStyle = '#ff003c';
        ctx.lineWidth = 2;
        ctx.setLineDash([10, 10]);
        ctx.strokeRect(w/2 - 65, h/2 - 65, 130, 130);
        ctx.setLineDash([]);
    }
    
    // Lane markings
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.setLineDash([15, 15]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w/2, 0); ctx.lineTo(w/2, h/2 - 60);
    ctx.moveTo(w/2, h/2 + 60); ctx.lineTo(w/2, h);
    ctx.moveTo(0, h/2); ctx.lineTo(w/2 - 60, h/2);
    ctx.moveTo(w/2 + 60, h/2); ctx.lineTo(w, h/2);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Traffic Heatmap Layer (Integrated)
    const getHeatColor = (q) => {
        const intensity = Math.min(q / 15, 1);
        if (intensity < 0.2) return 'rgba(57, 255, 20, 0.15)'; // Low: Green
        if (intensity < 0.6) return 'rgba(252, 238, 10, 0.2)'; // Med: Yellow
        return 'rgba(255, 0, 60, 0.3)'; // High: Red
    };

    // North Heat (left lane, top)
    ctx.fillStyle = getHeatColor(state.queues.N);
    ctx.fillRect(w/2 - 60, 0, 60, h/2 - 60);
    // South Heat (right lane, bottom)
    ctx.fillStyle = getHeatColor(state.queues.S);
    ctx.fillRect(w/2, h/2 + 60, 60, h/2 - 60);
    // East Heat (top lane, right)
    ctx.fillStyle = getHeatColor(state.queues.E);
    ctx.fillRect(w/2 + 60, h/2 - 60, w/2 - 60, 60);
    // West Heat (bottom lane, left)
    ctx.fillStyle = getHeatColor(state.queues.W);
    ctx.fillRect(0, h/2, w/2 - 60, 60);
    
    // Traffic Lights
    const drawLight = (x, y, activeColor, inactiveColor, isActive) => {
      ctx.fillStyle = isActive ? activeColor : inactiveColor;
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      if (isActive) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = activeColor;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    const nsGreen = state.phase === 'NS_GREEN';
    const ewGreen = state.phase === 'EW_GREEN';
    const nsYellow = state.phase === 'NS_YELLOW';
    const ewYellow = state.phase === 'EW_YELLOW';

    const getLightColor = (isGreen, isYellow) => {
        if (isGreen) return '#39ff14';
        if (isYellow) return '#fcee0a';
        return '#ff003c';
    }

    // N Light (top left of intersection)
    drawLight(w/2 - 75, h/2 - 75, getLightColor(nsGreen, nsYellow), '#222', true);
    // S Light (bottom right)
    drawLight(w/2 + 75, h/2 + 75, getLightColor(nsGreen, nsYellow), '#222', true);
    // E Light (top right)
    drawLight(w/2 + 75, h/2 - 75, getLightColor(ewGreen, ewYellow), '#222', true);
    // W Light (bottom left)
    drawLight(w/2 - 75, h/2 + 75, getLightColor(ewGreen, ewYellow), '#222', true);

    // Cars (Queues)
    const drawCar = (x, y, color) => {
        ctx.fillStyle = color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = color;
        ctx.beginPath();
        ctx.roundRect(x, y, 16, 16, 4);
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    const carColor = '#00f3ff';
    const emergencyColor = '#ff003c';

    // North queue
    for(let i=0; i<state.queues.N; i++) {
      const isEmergency = state.emergency_override === 'N' && i === state.queues.N - 1;
      drawCar(w/2 - 40, h/2 - 85 - (i*25), isEmergency ? emergencyColor : carColor);
    }
    if (state.emergency_override === 'N' && state.queues.N === 0) {
      drawCar(w/2 - 40, h/2 - 85, emergencyColor);
    }
    
    // South queue
    for(let i=0; i<state.queues.S; i++) {
      const isEmergency = state.emergency_override === 'S' && i === state.queues.S - 1;
      drawCar(w/2 + 24, h/2 + 70 + (i*25), isEmergency ? emergencyColor : carColor);
    }
    if (state.emergency_override === 'S' && state.queues.S === 0) {
      drawCar(w/2 + 24, h/2 + 70, emergencyColor);
    }

    // East queue
    for(let i=0; i<state.queues.E; i++) {
      const isEmergency = state.emergency_override === 'E' && i === state.queues.E - 1;
      drawCar(w/2 + 70 + (i*25), h/2 - 40, isEmergency ? emergencyColor : carColor);
    }
    if (state.emergency_override === 'E' && state.queues.E === 0) {
      drawCar(w/2 + 70, h/2 - 40, emergencyColor);
    }

    // West queue
    for(let i=0; i<state.queues.W; i++) {
      const isEmergency = state.emergency_override === 'W' && i === state.queues.W - 1;
      drawCar(w/2 - 85 - (i*25), h/2 + 24, isEmergency ? emergencyColor : carColor);
    }
    if (state.emergency_override === 'W' && state.queues.W === 0) {
      drawCar(w/2 - 85, h/2 + 24, emergencyColor);
    }
  }, [state]);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
};

export default IntersectionCanvas;
