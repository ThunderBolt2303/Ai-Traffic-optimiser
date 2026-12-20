<div align="center">
  <h1>🚦 UrbanSync: AI Traffic Signal Optimizer</h1>
  <p><strong>A Real-Time, Full-Stack Prototype for Smart City Traffic Management</strong></p>
</div>

<hr/>

## 📖 Overview

UrbanSync is a high-performance, real-time simulation of an AI-driven traffic intersection. Built to solve modern urban congestion, this prototype moves away from static, timer-based traffic lights. Instead, it utilizes dynamic algorithms that read live queue lengths to alter signal phases intelligently—minimizing wait times, reducing carbon emissions, and instantly prioritizing emergency vehicles.

This project was engineered specifically as a robust, decoupled full-stack application (Python/FastAPI Backend + React/Vite Frontend), demonstrating production-ready architecture rather than simple frontend mockups.

## ✨ Key Features

- **🧠 Dynamic AI Traffic Engine**: The backend state machine actively calculates optimal green/red light phases based on live vehicle queue density, adapting on-the-fly to changing traffic patterns.
- **🚨 Instant Emergency Override**: Acts as a simulated hardware interrupt. Emergency lanes instantly preempt the light cycle (skipping delays) to allow immediate passage for first responders.
- **📊 Real-Time Analytics & Predictions**: Continuously outputs live Peak Time Forecasts, Congestion Risk percentages, and Optimal Route recommendations based on current load.
- **🔥 Live Traffic Heatmaps**: The intersection drone-view features an integrated visual heatmap. Lanes dynamically glow from Green to Red as vehicle bottlenecks form.
- **⚙️ Interactive Command Center**: A 3-column dashboard allows users to toggle between AI and Manual modes, adjust simulation speed up to 3x, and instantly inject pre-trained scenario datasets (e.g., *Rush Hour*, *Uneven Load*).
- **⏱️ Average Wait Time Tracking**: Automatically tracks the wait time of every single vehicle in the queue and computes a live running average.

## 🛠️ Technology Stack

**Frontend (Client)**
- **React + Vite**: For blazing-fast HMR and modular component architecture.
- **HTML5 Canvas**: Powers the 60FPS "Drone View" intersection rendering without the heavy overhead of DOM elements or massive 3D libraries.
- **Vanilla CSS**: Used exclusively to achieve a modern, glassmorphic, neon-cyberpunk aesthetic suitable for a city planner dashboard.

**Backend (Server)**
- **Python + FastAPI**: Provides a lightning-fast, asynchronous REST API.
- **Asyncio**: Runs the continuous simulation loop in the background without blocking incoming API requests.
- **Pydantic**: Enforces strict data validation for all API payloads.

## 🚀 Getting Started

To run this prototype locally, you will need two terminal windows (one for the backend, one for the frontend).

### 1. Start the Backend
Navigate to the `backend` directory and install the requirements:
```bash
cd "Ai traffic optimiser/backend"
python -m venv venv

# Activate the virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8001
```
*The backend will now be running on `http://localhost:8001`.*

### 2. Start the Frontend
Open a new terminal, navigate to the `frontend` directory, and start the Vite server:
```bash
cd "Ai traffic optimiser/frontend"
npm install
npm run dev
```
*The frontend dashboard will now be accessible at `http://localhost:5173` (or the port printed by Vite).*

## 🎮 How to Demo

1. **Observe the Base AI**: Watch how the AI automatically balances the intersection based on the vehicles arriving.
2. **Inject a Scenario**: Click **RUSH HOUR** to instantly flood the queues with vehicles and watch the integrated Heatmap glow Red.
3. **Trigger an Emergency**: Click **North Green** under Emergency Override to watch the system instantly snap the lights to favor the North lane, proving preemptive hardware interrupt capabilities.
4. **Monitor the Logs**: Watch the Activity Logger in the bottom right accurately timestamp every phase change and override request in real time.
