import asyncio
import random
from enum import Enum
from pydantic import BaseModel
from typing import Dict, Optional

class Phase(str, Enum):
    NS_GREEN = "NS_GREEN"
    NS_YELLOW = "NS_YELLOW"
    EW_GREEN = "EW_GREEN"
    EW_YELLOW = "EW_YELLOW"

class Scenario(str, Enum):
    NORMAL = "NORMAL"
    RUSH_HOUR = "RUSH_HOUR"
    UNEVEN_LOAD = "UNEVEN_LOAD"

class EngineState(BaseModel):
    phase: Phase = Phase.NS_GREEN
    queues: Dict[str, int] = {"N": 0, "S": 0, "E": 0, "W": 0}
    scenario: Scenario = Scenario.NORMAL
    total_passed: int = 0
    co2_saved_kg: float = 0.0
    emergency_override: Optional[str] = None
    time_in_phase: int = 0
    logs: list = []
    predictions: dict = {}
    control_mode: str = "AI"
    flow_speed: float = 1.0
    avg_wait_time: float = 0.0
    total_wait_time: int = 0

class UrbanSyncEngine:
    def __init__(self):
        self.state = EngineState()
        self.running = False
        self.min_green_time = 5
        self.yellow_time = 3
        self._add_log("System initialized. Ready to start.")

    async def start(self):
        self.running = True
        asyncio.create_task(self._simulation_loop())

    def stop(self):
        self.running = False

    def get_state(self):
        return self.state

    def _add_log(self, message: str):
        from datetime import datetime
        timestamp = datetime.now().strftime("[%H:%M:%S]")
        self.state.logs.insert(0, {"time": timestamp, "msg": message})
        if len(self.state.logs) > 50:
            self.state.logs.pop()

    def set_scenario(self, scenario: Scenario):
        if self.state.scenario != scenario:
            self._add_log(f"Scenario changed to {scenario.value.replace('_', ' ').title()}")
            
        self.state.scenario = scenario
        
        # Instant dataset pre-seeding for prototype demo
        if scenario == Scenario.NORMAL:
            self.state.queues = {"N": 2, "S": 3, "E": 1, "W": 2}
        elif scenario == Scenario.RUSH_HOUR:
            self.state.queues = {"N": 12, "S": 14, "E": 11, "W": 13}
        elif scenario == Scenario.UNEVEN_LOAD:
            self.state.queues = {"N": 15, "S": 12, "E": 1, "W": 0}

    def set_control_mode(self, mode: str):
        self._add_log(f"Control mode changed to {mode}")
        self.state.control_mode = mode
        
    def set_flow_speed(self, speed: float):
        self._add_log(f"Simulation speed set to {speed}x")
        self.state.flow_speed = speed

    def trigger_emergency(self, lane: str):
        self._add_log(f"Emergency override triggered for {lane} lane")
        self.state.emergency_override = lane

    async def _simulation_loop(self):
        while self.running:
            await asyncio.sleep(1 / self.state.flow_speed)
            self.state.time_in_phase += 1
            
            total_waiting = sum(self.state.queues.values())
            self.state.total_wait_time += total_waiting
            if self.state.total_passed > 0:
                self.state.avg_wait_time = round(self.state.total_wait_time / max(1, self.state.total_passed), 1)

            self._simulate_arrivals()
            self._simulate_departures()
            self._evaluate_phase_change()
            self._update_predictions()

    def _simulate_arrivals(self):
        rates = {"N": 0.2, "S": 0.2, "E": 0.2, "W": 0.2}
        if self.state.scenario == Scenario.RUSH_HOUR:
            rates = {"N": 0.8, "S": 0.8, "E": 0.8, "W": 0.8}
        elif self.state.scenario == Scenario.UNEVEN_LOAD:
            rates = {"N": 0.9, "S": 0.9, "E": 0.1, "W": 0.1}

        for lane in self.state.queues.keys():
            if random.random() < rates[lane]:
                # Cap the queue size so it doesn't grow infinitely fast visually
                if self.state.queues[lane] < 15:
                    self.state.queues[lane] += 1
                    self.state.co2_saved_kg -= 0.05 

    def _simulate_departures(self):
        departed = 0
        if self.state.phase == Phase.NS_GREEN:
            for lane in ["N", "S"]:
                if self.state.queues[lane] > 0:
                    self.state.queues[lane] -= 1
                    departed += 1
        elif self.state.phase == Phase.EW_GREEN:
            for lane in ["E", "W"]:
                if self.state.queues[lane] > 0:
                    self.state.queues[lane] -= 1
                    departed += 1

        self.state.total_passed += departed
        self.state.co2_saved_kg += departed * 0.12 

    def _evaluate_phase_change(self):
        # Handle emergency (this works in both modes)
        if self.state.emergency_override:
            target_phase = Phase.NS_GREEN if self.state.emergency_override in ["N", "S"] else Phase.EW_GREEN
            
            # Instant phase change for immediate visual feedback in demo
            if self.state.phase != target_phase:
                self._add_log(f"Instant override applied for {self.state.emergency_override}")
                self.state.phase = target_phase
                self.state.time_in_phase = 0
                
            self.state.emergency_override = None
            return

        if self.state.control_mode == "Manual":
            return

        # Dynamic AI logic
        ns_queue = self.state.queues["N"] + self.state.queues["S"]
        ew_queue = self.state.queues["E"] + self.state.queues["W"]

        if self.state.phase == Phase.NS_GREEN:
            if self.state.time_in_phase > self.min_green_time and (ew_queue > ns_queue or (ns_queue == 0 and ew_queue > 0)):
                self.state.phase = Phase.NS_YELLOW
                self.state.time_in_phase = 0
        elif self.state.phase == Phase.EW_GREEN:
            if self.state.time_in_phase > self.min_green_time and (ns_queue > ew_queue or (ew_queue == 0 and ns_queue > 0)):
                self.state.phase = Phase.EW_YELLOW
                self.state.time_in_phase = 0
        elif self.state.phase == Phase.NS_YELLOW:
            if self.state.time_in_phase >= self.yellow_time:
                self.state.phase = Phase.EW_GREEN
                self.state.time_in_phase = 0
        elif self.state.phase == Phase.EW_YELLOW:
            if self.state.time_in_phase >= self.yellow_time:
                self.state.phase = Phase.NS_GREEN
                self.state.time_in_phase = 0
                self._add_log("Phase changed to NS Green")

    def _update_predictions(self):
        total_q = sum(self.state.queues.values())
        
        # Congestion Risk
        if total_q > 25:
            risk = min(99, 50 + (total_q - 25) * 2)
        else:
            risk = max(5, total_q * 2)
            
        # Peak time forecast
        if self.state.scenario == Scenario.RUSH_HOUR:
            forecast = "High"
        elif self.state.scenario == Scenario.UNEVEN_LOAD:
            forecast = "Moderate"
        else:
            forecast = "Low" if total_q < 15 else "Moderate"
            
        # Optimal route
        ns_q = self.state.queues["N"] + self.state.queues["S"]
        ew_q = self.state.queues["E"] + self.state.queues["W"]
        
        if ns_q < ew_q:
            route = "North-South"
        elif ew_q < ns_q:
            route = "East-West"
        else:
            route = "Any"
            
        self.state.predictions = {
            "peak_forecast": forecast,
            "congestion_risk": f"{risk}%",
            "optimal_route": route
        }
