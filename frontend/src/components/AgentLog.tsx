import { useRef, useEffect } from 'react';
import type { AgentEvent } from '../types';

const AGENT_COLORS: Record<string, { text: string; bg: string; border: string }> = {
  Perception: { text: 'text-arya-blue', bg: 'bg-arya-blue/10', border: 'border-arya-blue/30' },
  Orchestrator: { text: 'text-arya-purple', bg: 'bg-arya-purple/10', border: 'border-arya-purple/30' },
  Memory: { text: 'text-arya-teal', bg: 'bg-arya-teal/10', border: 'border-arya-teal/30' },
  Planner: { text: 'text-arya-yellow', bg: 'bg-arya-yellow/10', border: 'border-arya-yellow/30' },
  Executor: { text: 'text-arya-green', bg: 'bg-arya-green/10', border: 'border-arya-green/30' },
};

function formatTime(ts: number): string {
  return new Date(ts * 1000).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

interface Props {
  events: AgentEvent[];
  onClear: () => void;
}

export default function AgentLog({ events, onClear }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [events]);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-arya-border">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-arya-teal animate-pulse-glow" />
          <h2 className="text-sm font-semibold text-arya-text tracking-wide uppercase">
            Agent Activity
          </h2>
          <span className="text-xs text-arya-text-muted ml-1">
            ({events.filter(e => e.type === 'agent_event').length} events)
          </span>
        </div>
        <button
          onClick={onClear}
          className="text-xs text-arya-text-muted hover:text-arya-text transition-colors px-2 py-1 rounded hover:bg-arya-card-hover"
        >
          Clear
        </button>
      </div>

      {/* Log Body */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2 font-mono text-sm">
        {events.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-arya-text-muted">
            <span className="text-3xl mb-3">🧠</span>
            <p className="text-sm">Waiting for agent activity…</p>
            <p className="text-xs mt-1">Run a simulation to see ARYA's reasoning</p>
          </div>
        )}

        {events.map((event, i) => {
          if (event.type === 'simulation_start') {
            return (
              <div key={i} className="animate-slide-in">
                <div className="flex items-center gap-2 py-2 px-3 rounded-lg bg-arya-orange/5 border border-arya-orange/20">
                  <span className="text-arya-orange text-xs font-bold tracking-widest uppercase">
                    ▶ Simulation: {event.name}
                  </span>
                </div>
              </div>
            );
          }

          if (event.type === 'simulation_end') {
            return (
              <div key={i} className="animate-slide-in">
                <div className="flex items-center gap-2 py-2 px-3 rounded-lg bg-arya-green/5 border border-arya-green/20">
                  <span className="text-arya-green text-xs font-bold tracking-widest uppercase">
                    ✓ Simulation Complete
                  </span>
                </div>
              </div>
            );
          }

          if (event.type !== 'agent_event' || !event.agent) return null;

          const colors = AGENT_COLORS[event.agent] || AGENT_COLORS.Perception;
          const severityDot =
            event.severity === 'alert'
              ? 'bg-arya-red'
              : event.severity === 'warning'
              ? 'bg-arya-orange'
              : event.severity === 'success'
              ? 'bg-arya-green'
              : 'bg-arya-blue';

          return (
            <div
              key={i}
              className={`animate-slide-in rounded-lg border ${colors.border} ${colors.bg} p-3 transition-all hover:border-opacity-60`}
              style={{ animationDelay: `${(i % 5) * 50}ms` }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${severityDot}`} />
                <span className={`text-xs font-bold tracking-wider uppercase ${colors.text}`}>
                  {event.agent}
                </span>
                <span className="text-arya-text-muted text-[10px] ml-auto">
                  {formatTime(event.timestamp)}
                </span>
              </div>
              <p className="text-arya-text text-xs leading-relaxed pl-3.5">
                {event.message}
              </p>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
