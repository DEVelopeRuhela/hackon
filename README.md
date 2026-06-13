<p align="center">
  <img src="https://img.shields.io/badge/ARYA-Smart%20Home-ff6b2c?style=for-the-badge&labelColor=0a0a0f" alt="ARYA Badge"/>
  <img src="https://img.shields.io/badge/Python-FastAPI-009688?style=for-the-badge&logo=fastapi&labelColor=0a0a0f" alt="FastAPI"/>
  <img src="https://img.shields.io/badge/React-TypeScript-3b82f6?style=for-the-badge&logo=react&labelColor=0a0a0f" alt="React"/>
  <img src="https://img.shields.io/badge/Tailwind-CSS-06b6d4?style=for-the-badge&logo=tailwindcss&labelColor=0a0a0f" alt="Tailwind"/>
</p>

# 🏠 ARYA — Adaptive Routine & Yield Agent

> A **Context-Aware Smart Home System** tailored for Indian households. ARYA doesn't wait for commands — it **anticipates** your family's needs.

---

## 🧠 What is ARYA?

Standard smart home devices are reactive — they wait for you to say *"turn on the geyser."* ARYA is **proactive**. It learns the unique daily rhythms of an Indian household and acts before you even ask.

ARYA uses a simulated **multi-agent AI pipeline** to observe, reason, remember, plan, and execute — just like a thoughtful family member who knows the house inside out.

### The Sharma Family Example

ARYA knows the Sharma family's routines:
- 🙏 **Morning Pooja at 7:00 AM** — Geyser turns on early so hot water is ready; temple light switches on automatically.
- ♨️ **Pressure Cooker (3 whistles = Dal)** — Auto-shutoff when the recipe is done.
- 💧 **Water Motor** — Starts when municipal supply is detected and tank is low.
- ⚡ **Power Cut** — Inverter activates instantly, AC is shed to conserve battery.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    ARYA Frontend                     │
│          React + TypeScript + Tailwind CSS           │
│                                                     │
│  ┌──────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │ Device   │  │  Simulation  │  │  Agent Log    │  │
│  │ Grid     │  │  Panel       │  │  (WebSocket)  │  │
│  └──────────┘  └──────────────┘  └───────────────┘  │
└──────────────────────┬──────────────────────────────┘
                       │ WebSocket + REST
┌──────────────────────▼──────────────────────────────┐
│                    ARYA Backend                      │
│               FastAPI + WebSockets                   │
│                                                     │
│  ┌────────────┐  ┌─────────┐  ┌──────────────────┐  │
│  │ Perception │→ │ Memory  │→ │ Planner/Executor │  │
│  └────────────┘  └─────────┘  └──────────────────┘  │
│         ↑                              ↓             │
│    Orchestrator              Device State Manager    │
└─────────────────────────────────────────────────────┘
```

### Multi-Agent Pipeline

| Agent | Role |
|-------|------|
| **🔵 Perception** | Reads raw sensor data (motion, temperature, audio, power grid) |
| **🟣 Orchestrator** | Evaluates context and coordinates the pipeline |
| **🟢 Memory** | Matches against learned family routines with confidence scores |
| **🟡 Planner** | Generates a proactive action plan |
| **🟢 Executor** | Fires device commands and confirmations |

---

## 🖥️ Dashboard Preview

The UI follows a **high-contrast dark aesthetic** — deep blacks, vibrant orange alerts, and teal glow states for active devices. The agent log streams reasoning in real-time with color-coded entries and smooth slide-in animations.

**Layout:**
- **Left Panel** — Device grid (6 smart devices) + Simulation controls (4 scenarios)
- **Right Panel** — Terminal-style agent activity feed with auto-scroll

---

## 📂 Project Structure

```
ahp1/
├── backend/
│   ├── main.py                 # FastAPI server, WebSocket, 4 simulation scenarios
│   └── requirements.txt        # Python dependencies
│
├── frontend/
│   ├── index.html              # Entry HTML with Inter font & SEO meta
│   ├── vite.config.ts          # Vite + Tailwind v4 + API proxy config
│   ├── package.json
│   └── src/
│       ├── App.tsx             # Main dashboard layout
│       ├── useArya.ts          # Custom hook — WebSocket + state management
│       ├── types.ts            # Shared TypeScript types & scenario definitions
│       ├── index.css           # Tailwind v4 + ARYA custom theme tokens
│       └── components/
│           ├── AgentLog.tsx     # Real-time agent reasoning feed
│           ├── DeviceGrid.tsx   # Interactive device cards with glow states
│           └── SimPanel.tsx     # Simulation scenario trigger buttons
│
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites

- **Python 3.9+**
- **Node.js 18+** & npm

### 1. Clone & Setup Backend

```bash
cd backend
pip install -r requirements.txt
```

### 2. Setup Frontend

```bash
cd frontend
npm install
```

### 3. Run Both Servers

**Terminal 1 — Backend (port 8000):**
```bash
cd backend
python3 -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

**Terminal 2 — Frontend (port 5173):**
```bash
cd frontend
npm run dev
```

### 4. Open the Dashboard

Navigate to **[http://localhost:5173](http://localhost:5173)** and click any simulation button to watch ARYA think.

---

## 🎮 Available Simulations

| Scenario | Trigger | What Happens |
|----------|---------|--------------|
| 🙏 **Morning Pooja** | `POST /api/simulate/morning` | Geyser + Temple Light turn on proactively for 7 AM pooja |
| ♨️ **Pressure Cooker** | `POST /api/simulate/cooker` | Auto-shutoff after 3 whistles (dal recipe detected) |
| 💧 **Water Motor** | `POST /api/simulate/water` | Motor starts when municipal supply detected & tank is low |
| ⚡ **Power Cut** | `POST /api/simulate/powercut` | Inverter activates, AC is shed to conserve battery |

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/devices` | List all devices and their current state |
| `POST` | `/api/devices/{id}/toggle` | Toggle a device ON/OFF |
| `POST` | `/api/simulate/{scenario}` | Run a simulation (`morning`, `cooker`, `water`, `powercut`) |
| `POST` | `/api/reset` | Reset all devices to OFF |
| `WS` | `/ws/events` | WebSocket stream for real-time agent events & device updates |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Backend** | Python, FastAPI, WebSockets, Uvicorn |
| **Frontend** | React 19, TypeScript, Vite |
| **Styling** | Tailwind CSS v4, Custom dark theme |
| **Font** | Inter (Google Fonts) |
| **Communication** | WebSocket (real-time) + REST (commands) |

---

## 🗺️ Roadmap

- [ ] **Amazon Bedrock Integration** — Replace stubbed agents with real LLM reasoning
- [ ] **LangGraph Pipeline** — Multi-agent orchestration with state graphs
- [ ] **Sensor Dashboard** — Live charts for temperature, water level, power metrics
- [ ] **Voice Control** — Hindi + English natural language commands
- [ ] **Mobile App** — React Native companion for notifications
- [ ] **Learning Engine** — Adapt to changing family routines over time

---

## 👥 Team

Built for the hackathon — demonstrating how AI can make Indian smart homes truly intelligent.

---

<p align="center">
  <sub>Made with 🧡 for Indian households</sub>
</p>
