import { useArya } from './useArya';
import DeviceGrid from './components/DeviceGrid';
import AgentLog from './components/AgentLog';
import SimPanel from './components/SimPanel';

export default function App() {
  const { devices, events, connected, simulating, simulate, toggleDevice, resetAll, clearLog } =
    useArya();

  return (
    <div className="min-h-screen bg-arya-bg text-arya-text">
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header className="border-b border-arya-border bg-arya-surface/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-arya-orange to-arya-orange/60 flex items-center justify-center shadow-[0_0_12px_rgba(255,107,44,0.3)]">
              <span className="text-white font-black text-sm">A</span>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight">
                ARYA
              </h1>
              <p className="text-[10px] text-arya-text-muted tracking-widest uppercase -mt-0.5">
                Adaptive Routine & Yield Agent
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Connection indicator */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-arya-card border border-arya-border">
              <div
                className={`w-2 h-2 rounded-full transition-colors ${
                  connected
                    ? 'bg-arya-green shadow-[0_0_6px_rgba(34,197,94,0.5)]'
                    : 'bg-arya-red shadow-[0_0_6px_rgba(239,68,68,0.5)]'
                }`}
              />
              <span className="text-[10px] font-medium text-arya-text-dim uppercase tracking-wider">
                {connected ? 'Live' : 'Offline'}
              </span>
            </div>

            {/* Family badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-arya-card border border-arya-border">
              <span className="text-xs">🏠</span>
              <span className="text-[10px] font-medium text-arya-text-dim tracking-wider">
                Sharma Family
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main 3-Panel Layout ─────────────────────────────────────── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-[calc(100vh-5.5rem)]">

          {/* Left Column: Devices + Simulations */}
          <div className="lg:col-span-5 flex flex-col gap-5 overflow-y-auto pr-1">
            {/* Devices Section */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <h2 className="text-sm font-semibold text-arya-text tracking-wide uppercase flex items-center gap-2">
                  <span className="text-arya-teal">▸</span> Devices
                </h2>
                <span className="text-[10px] text-arya-text-muted">
                  ({devices.filter(d => d.status).length}/{devices.length} active)
                </span>
              </div>
              <DeviceGrid devices={devices} onToggle={toggleDevice} />
            </section>

            {/* Simulations Section */}
            <section className="mt-1">
              <SimPanel onSimulate={simulate} onReset={resetAll} simulating={simulating} />
            </section>
          </div>

          {/* Right Column: Agent Log */}
          <div className="lg:col-span-7 rounded-xl border border-arya-border bg-arya-surface overflow-hidden flex flex-col min-h-[400px]">
            <AgentLog events={events} onClear={clearLog} />
          </div>
        </div>
      </main>
    </div>
  );
}
