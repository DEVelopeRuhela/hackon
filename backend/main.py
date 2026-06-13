"""
ARYA Backend — Adaptive Routine & Yield Agent
FastAPI + WebSocket mock multi-agent pipeline for Indian smart-home simulation.
"""

from __future__ import annotations

import asyncio
import json
import time
from contextlib import asynccontextmanager
from typing import Set

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

# ---------------------------------------------------------------------------
# Connected WebSocket clients
# ---------------------------------------------------------------------------
connected_clients: Set[WebSocket] = set()

# ---------------------------------------------------------------------------
# Mock device state
# ---------------------------------------------------------------------------
devices = {
    "geyser": {"id": "geyser", "name": "Geyser", "icon": "🔥", "status": False, "room": "Bathroom"},
    "water_motor": {"id": "water_motor", "name": "Water Motor", "icon": "💧", "status": False, "room": "Utility"},
    "pressure_cooker": {"id": "pressure_cooker", "name": "Pressure Cooker", "icon": "♨️", "status": False, "room": "Kitchen"},
    "temple_light": {"id": "temple_light", "name": "Temple Light", "icon": "🪔", "status": False, "room": "Pooja Room"},
    "ac_bedroom": {"id": "ac_bedroom", "name": "Bedroom AC", "icon": "❄️", "status": False, "room": "Bedroom"},
    "inverter": {"id": "inverter", "name": "Inverter", "icon": "🔋", "status": False, "room": "Utility"},
}

# ---------------------------------------------------------------------------
# Simulation sequences
# ---------------------------------------------------------------------------
MORNING_ROUTINE = [
    {
        "agent": "Perception",
        "message": "Raw Sensor: Motion detected in Kitchen & Geyser Temp at 22°C (Low).",
        "severity": "info",
        "device_updates": {},
    },
    {
        "agent": "Orchestrator",
        "message": "Evaluating morning context… Cross-referencing time (6:30 AM), motion patterns, and temperature readings.",
        "severity": "info",
        "device_updates": {},
    },
    {
        "agent": "Memory",
        "message": "Matched Sharma Family Routine: Morning Pooja at 7:00 AM (94% confidence). Mrs. Sharma prefers hot water by 6:50 AM.",
        "severity": "success",
        "device_updates": {},
    },
    {
        "agent": "Planner",
        "message": "Proactive Action Plan: 1) Turn on Geyser now → hot water ready by 6:50 AM. 2) Switch on Temple Light for Pooja at 6:55 AM.",
        "severity": "warning",
        "device_updates": {},
    },
    {
        "agent": "Executor",
        "message": "✅ Command fired: Geyser → ON",
        "severity": "success",
        "device_updates": {"geyser": True},
    },
    {
        "agent": "Executor",
        "message": "✅ Command fired: Temple Light → ON",
        "severity": "success",
        "device_updates": {"temple_light": True},
    },
]

PRESSURE_COOKER_ROUTINE = [
    {
        "agent": "Perception",
        "message": "Audio Sensor: 3 whistle sounds detected from Kitchen pressure cooker.",
        "severity": "info",
        "device_updates": {},
    },
    {
        "agent": "Orchestrator",
        "message": "Evaluating cooking context… Checking whistle count against recipe database.",
        "severity": "info",
        "device_updates": {},
    },
    {
        "agent": "Memory",
        "message": "Recipe Match: Dal (3 whistles required). Mrs. Sharma's Tuesday lunch pattern — 97% confidence.",
        "severity": "success",
        "device_updates": {},
    },
    {
        "agent": "Planner",
        "message": "Action: Turn OFF Pressure Cooker burner. Send notification to Mrs. Sharma's phone.",
        "severity": "warning",
        "device_updates": {},
    },
    {
        "agent": "Executor",
        "message": "✅ Command fired: Pressure Cooker → OFF. Notification sent.",
        "severity": "success",
        "device_updates": {"pressure_cooker": False},
    },
]

WATER_MOTOR_ROUTINE = [
    {
        "agent": "Perception",
        "message": "Tank Level Sensor: Overhead tank at 18% capacity. Municipal water supply detected ON.",
        "severity": "info",
        "device_updates": {},
    },
    {
        "agent": "Orchestrator",
        "message": "Evaluating water supply window… Municipal supply typically available 6 AM – 8 AM in this locality.",
        "severity": "info",
        "device_updates": {},
    },
    {
        "agent": "Memory",
        "message": "Historical: Sharma family uses ~500L/day. Tank capacity 1000L. Motor fill time ≈ 45 min.",
        "severity": "success",
        "device_updates": {},
    },
    {
        "agent": "Planner",
        "message": "Proactive Action: Start Water Motor immediately. Auto-shutoff when tank reaches 95%.",
        "severity": "warning",
        "device_updates": {},
    },
    {
        "agent": "Executor",
        "message": "✅ Command fired: Water Motor → ON. Auto-shutoff scheduled.",
        "severity": "success",
        "device_updates": {"water_motor": True},
    },
]

POWER_CUT_ROUTINE = [
    {
        "agent": "Perception",
        "message": "⚡ Power Grid: Mains electricity DISCONNECTED. Voltage dropped to 0V.",
        "severity": "alert",
        "device_updates": {},
    },
    {
        "agent": "Orchestrator",
        "message": "EMERGENCY PROTOCOL: Power cut detected. Activating load-shedding contingency.",
        "severity": "alert",
        "device_updates": {},
    },
    {
        "agent": "Memory",
        "message": "Pattern: Area experiences scheduled load-shedding 2 PM – 4 PM on weekdays. Duration: ~2 hours.",
        "severity": "info",
        "device_updates": {},
    },
    {
        "agent": "Planner",
        "message": "Action Plan: 1) Activate Inverter. 2) Turn OFF AC (high draw). 3) Keep essentials (lights, fan, WiFi) on inverter.",
        "severity": "warning",
        "device_updates": {},
    },
    {
        "agent": "Executor",
        "message": "✅ Inverter → ON | AC → OFF | Essential load transferred.",
        "severity": "success",
        "device_updates": {"inverter": True, "ac_bedroom": False},
    },
]

SIMULATIONS = {
    "morning": {"name": "Morning Pooja Routine", "sequence": MORNING_ROUTINE},
    "cooker": {"name": "Pressure Cooker Alert", "sequence": PRESSURE_COOKER_ROUTINE},
    "water": {"name": "Water Motor Schedule", "sequence": WATER_MOTOR_ROUTINE},
    "powercut": {"name": "Power Cut Response", "sequence": POWER_CUT_ROUTINE},
}


# ---------------------------------------------------------------------------
# Lifespan
# ---------------------------------------------------------------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    yield


app = FastAPI(title="ARYA Backend", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
async def broadcast(payload: dict):
    """Send a JSON message to every connected WebSocket client."""
    dead: list[WebSocket] = []
    for ws in connected_clients:
        try:
            await ws.send_json(payload)
        except Exception:
            dead.append(ws)
    for ws in dead:
        connected_clients.discard(ws)


# ---------------------------------------------------------------------------
# REST endpoints
# ---------------------------------------------------------------------------
@app.get("/api/devices")
async def get_devices():
    return list(devices.values())


@app.post("/api/devices/{device_id}/toggle")
async def toggle_device(device_id: str):
    if device_id not in devices:
        return {"error": "Device not found"}
    devices[device_id]["status"] = not devices[device_id]["status"]
    await broadcast({
        "type": "device_update",
        "device": devices[device_id],
        "timestamp": time.time(),
    })
    return devices[device_id]


@app.post("/api/simulate/{scenario}")
async def simulate(scenario: str):
    sim = SIMULATIONS.get(scenario)
    if not sim:
        return {"error": f"Unknown scenario: {scenario}. Available: {list(SIMULATIONS.keys())}"}

    async def run():
        await broadcast({
            "type": "simulation_start",
            "scenario": scenario,
            "name": sim["name"],
            "timestamp": time.time(),
        })
        for step in sim["sequence"]:
            await asyncio.sleep(1.5)
            # Apply device state changes
            for dev_id, new_state in step["device_updates"].items():
                if dev_id in devices:
                    devices[dev_id]["status"] = new_state
            await broadcast({
                "type": "agent_event",
                "agent": step["agent"],
                "message": step["message"],
                "severity": step["severity"],
                "device_updates": {
                    dev_id: devices[dev_id] for dev_id in step["device_updates"] if dev_id in devices
                },
                "timestamp": time.time(),
            })
        await broadcast({
            "type": "simulation_end",
            "scenario": scenario,
            "timestamp": time.time(),
        })

    asyncio.create_task(run())
    return {"status": "Simulation started", "scenario": scenario}


@app.post("/api/reset")
async def reset_devices():
    for dev in devices.values():
        dev["status"] = False
    await broadcast({
        "type": "reset",
        "devices": list(devices.values()),
        "timestamp": time.time(),
    })
    return {"status": "All devices reset"}


# ---------------------------------------------------------------------------
# WebSocket
# ---------------------------------------------------------------------------
@app.websocket("/ws/events")
async def websocket_endpoint(ws: WebSocket):
    await ws.accept()
    connected_clients.add(ws)
    try:
        # Send initial device state
        await ws.send_json({
            "type": "init",
            "devices": list(devices.values()),
            "timestamp": time.time(),
        })
        # Keep connection alive
        while True:
            data = await ws.receive_text()
            # Echo heartbeat
            if data == "ping":
                await ws.send_json({"type": "pong"})
    except WebSocketDisconnect:
        connected_clients.discard(ws)
    except Exception:
        connected_clients.discard(ws)
