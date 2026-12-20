# UrbanSync - AI Traffic Signal Optimiser

A full-stack prototype that simulates a 4-way traffic intersection where signal timings adapt to queue lengths instead of running on fixed timers. Built for a hackathon using FastAPI on the backend and React (Vite + HTML5 Canvas) on the frontend.

## What it does

- **Queue-based signal switching**: In `AI` mode, the backend compares North-South vs East-West queue lengths and switches phases after a minimum green time (5 ticks) with a 3-tick yellow transition.
- **Emergency override**: Lets you force North-South or East-West green immediately, bypassing the normal cycle (works in both `AI` and `Manual` modes).
- **Scenarios**: Switch between `NORMAL`, `RUSH_HOUR`, and `UNEVEN_LOAD` to see how the intersection reacts to different arrival rates and queue spikes.
- **Manual controls & speed**: Pause automatic switching by switching to `Manual` mode, and adjust the simulation speed from the sidebar.
- **Live dashboard**: Shows an HTML5 canvas view of the intersection, queue heatmap, vehicles passed, estimated CO2 saved, average wait time, congestion risk, and the last 50 timestamped log entries.

## Project structure

```text
Ai traffic optimiser/
├── backend/
│   ├── engine.py          # Async simulation loop and signal logic
│   ├── main.py            # FastAPI endpoints and CORS setup
│   └── requirements.txt   # fastapi, uvicorn, pydantic
└── frontend/
    └── src/
        ├── App.jsx
        └── components/    # Canvas view, controls, predictions, heatmap, logs
```

## Running it locally

You'll need two terminals (one for the backend and one for the frontend).

### Backend

```bash
cd "Ai traffic optimiser/backend"
python -m venv venv

# Windows
venv\Scripts\activate
# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8001
```

The API runs on `http://localhost:8001`.

### Frontend

```bash
cd "Ai traffic optimiser/frontend"
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`). The dashboard polls `http://localhost:8001/api/state` every second.

## API endpoints

| Method | Endpoint | Body | Description |
| --- | --- | --- | --- |
| `GET` | `/api/state` | - | Current queues, phase, metrics, predictions, and logs |
| `POST` | `/api/scenario` | `{"scenario": "RUSH_HOUR"}` | `NORMAL`, `RUSH_HOUR`, or `UNEVEN_LOAD` |
| `POST` | `/api/emergency` | `{"lane": "N"}` | Immediately switches signal for `N`, `S`, `E`, or `W` |
| `POST` | `/api/mode` | `{"mode": "AI"}` | Switch between `AI` and `Manual` |
| `POST` | `/api/speed` | `{"speed": 2.0}` | Simulation tick speed multiplier |

## Notes

- Queue counts are capped at 15 vehicles per lane so the canvas stays readable.
- This uses a rule-based queue heuristic and synthetic arrival rates rather than a trained ML model or live camera feed.
- The backend runs with `allow_origins=["*"]` for local dev convenience.
