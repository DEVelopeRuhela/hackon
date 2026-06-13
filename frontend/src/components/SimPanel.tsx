import { SCENARIOS } from '../types';
import type { Scenario } from '../types';

interface Props {
  onSimulate: (scenario: string) => void;
  onReset: () => void;
  simulating: boolean;
}

export default function SimPanel({ onSimulate, onReset, simulating }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-1">
        <h2 className="text-sm font-semibold text-arya-text tracking-wide uppercase flex items-center gap-2">
          <span className="text-arya-orange">▸</span> Simulations
        </h2>
        <button
          onClick={onReset}
          disabled={simulating}
          className="text-[10px] uppercase tracking-wider text-arya-text-muted hover:text-arya-red 
                     transition-colors px-2 py-1 rounded hover:bg-arya-red/10 disabled:opacity-30"
        >
          Reset All
        </button>
      </div>

      {SCENARIOS.map((s) => (
        <button
          key={s.id}
          onClick={() => onSimulate(s.id)}
          disabled={simulating}
          className={`
            w-full text-left rounded-xl border border-arya-border bg-arya-card p-4
            transition-all duration-200 group
            ${
              simulating
                ? 'opacity-40 cursor-not-allowed'
                : 'hover:border-arya-orange/40 hover:bg-arya-card-hover hover:shadow-[0_0_20px_rgba(255,107,44,0.06)] cursor-pointer'
            }
          `}
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
              {s.icon}
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-arya-text group-hover:text-arya-orange transition-colors">
                {s.name}
              </h3>
              <p className="text-[11px] text-arya-text-muted mt-0.5 leading-relaxed">
                {s.description}
              </p>
            </div>
            <div
              className={`
                w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200
                ${simulating ? 'bg-arya-card' : 'bg-arya-orange/10 text-arya-orange group-hover:bg-arya-orange/20'}
              `}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
          </div>
        </button>
      ))}

      {simulating && (
        <div className="flex items-center justify-center gap-2 py-3 text-arya-orange animate-pulse-glow">
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          <span className="text-xs font-semibold tracking-wider uppercase">Agents reasoning…</span>
        </div>
      )}
    </div>
  );
}
