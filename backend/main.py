from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import json
import random
import numpy as np

# Internal LunaBot Modules
from ai.fusion.sensor_fusion import SensorFusion
from ai.mapping.slam_mapper import SLAMMapper 
from services.command_service import CommandService
from services.analytics_service import AnalyticsService

app = FastAPI(title="LunaBot Real-Time Backend")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Core Services
fusion = SensorFusion()
mapper = SLAMMapper(size=20, resolution=0.5) 
command_service = CommandService()
analytics = AnalyticsService()

@app.get("/")
async def root():
    return {"message": "LunaBot Integrated Backend is Online", "estop": command_service.emergency_stop}

@app.get("/metrics")
async def get_metrics():
    return analytics.get_performance_report()

@app.post("/control")
async def control_robot(command: dict):
    return command_service.execute_command(command)

# Telemetry WebSocket
@app.websocket("/ws/telemetry")
async def telemetry_websocket(websocket: WebSocket):
    await websocket.accept()
    counter = 0
    try:
        while True:
            # 1. Simulate prediction step in EKF
            fusion.predict(0.1)
            
            # 2. Simulate sensor update if not in estop
            if not command_service.emergency_stop:
                # Apply current manual or autonomous velocity
                cmd_parts = command_service.current_command.replace("MOVING(", "").replace(")", "").split(",")
                v = float(cmd_parts[0]) if "MOVING" in command_service.current_command else random.uniform(0.1, 0.2)
                omega = float(cmd_parts[1]) if "MOVING" in command_service.current_command else random.uniform(-0.01, 0.01)
                
                fusion.update([
                    max(0, v + random.uniform(-0.01, 0.01)), 
                    omega + random.uniform(-0.01, 0.01),
                    fusion.state[2] + random.uniform(-0.001, 0.001)
                ])
                
                # 3. Update SLAM Map (Simulated LiDAR)
                if counter % 5 == 0:
                    mock_ranges = [random.uniform(1, 5) for _ in range(10)]
                    mock_angles = np.linspace(-np.pi/2, np.pi/2, 10)
                    mapper.update_map(fusion.state[:3], mock_ranges, mock_angles)
            
            state = fusion.state
            
            # Update metrics
            analytics.update_metrics(state[:2], [5.0, 5.0], 98.5 - (state[0] * 0.1))
            
            telemetry = {
                "position": {
                    "x": float(state[0]),
                    "y": float(state[1]),
                    "z": 0.0
                },
                "orientation": {
                    "yaw": float(np.degrees(state[2]))
                },
                "battery": 98.5 - (fusion.state[0] * 0.1), # Mock drain
                "status": "STOPPED" if command_service.emergency_stop else "AUTONOMOUS",
                "hazard_detected": random.random() > 0.95,
                "current_action": command_service.current_command,
                "map_update": mapper.get_map_data() if counter % 10 == 0 else None
            }
            
            await websocket.send_text(json.dumps(telemetry))
            counter += 1
            await asyncio.sleep(0.1) # 10Hz telemetry
    except WebSocketDisconnect:
        pass

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
