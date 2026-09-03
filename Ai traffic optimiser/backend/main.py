from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from engine import UrbanSyncEngine, Scenario

app = FastAPI(title="UrbanSync API")

# Allow frontend to access API (especially needed during local dev with React on port 5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

engine = UrbanSyncEngine()

@app.on_event("startup")
async def startup_event():
    await engine.start()

@app.on_event("shutdown")
def shutdown_event():
    engine.stop()

@app.get("/api/state")
def get_state():
    return engine.state

class ScenarioRequest(BaseModel):
    scenario: str

class ModeRequest(BaseModel):
    mode: str

class SpeedRequest(BaseModel):
    speed: float

@app.post("/api/scenario")
def set_scenario(req: ScenarioRequest):
    try:
        scenario_enum = Scenario(req.scenario)
        engine.set_scenario(scenario_enum)
        return {"status": "success", "scenario": scenario_enum}
    except ValueError:
        return {"status": "error", "message": "Invalid scenario"}

class EmergencyRequest(BaseModel):
    lane: str

@app.post("/api/emergency")
async def trigger_emergency(req: EmergencyRequest):
    engine.trigger_emergency(req.lane)
    return engine.get_state()

@app.post("/api/mode")
async def set_mode(req: ModeRequest):
    engine.set_control_mode(req.mode)
    return engine.get_state()

@app.post("/api/speed")
async def set_speed(req: SpeedRequest):
    engine.set_flow_speed(req.speed)
    return engine.get_state()
