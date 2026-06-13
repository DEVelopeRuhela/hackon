import type { Device } from '../types';

interface Props {
  devices: Device[];
  onToggle: (id: string) => void;
}

export default function DeviceGrid({ devices, onToggle }: Props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {devices.map((device) => (
        <button
          key={device.id}
          onClick={() => onToggle(device.id)}
          className={`
            group relative overflow-hidden rounded-xl border p-4
            transition-all duration-300 ease-out cursor-pointer text-left
            ${
              device.status
                ? 'bg-arya-card border-arya-teal/40 shadow-[0_0_20px_rgba(45,212,191,0.08)]'
                : 'bg-arya-card border-arya-border hover:border-arya-border-light'
            }
            hover:scale-[1.02] active:scale-[0.98]
          `}
        >
          {/* Glow effect when active */}
          {device.status && (
            <div className="absolute inset-0 bg-gradient-to-br from-arya-teal/5 to-transparent pointer-events-none" />
          )}

          <div className="relative z-10">
            {/* Icon & Status */}
            <div className="flex items-start justify-between mb-3">
              <span className="text-2xl">{device.icon}</span>
              <div
                className={`
                  w-2.5 h-2.5 rounded-full transition-all duration-300
                  ${device.status ? 'bg-arya-teal shadow-[0_0_8px_rgba(45,212,191,0.5)]' : 'bg-arya-text-muted/30'}
                `}
              />
            </div>

            {/* Name */}
            <h3 className="text-sm font-semibold text-arya-text mb-0.5 truncate">
              {device.name}
            </h3>

            {/* Room */}
            <p className="text-[11px] text-arya-text-muted mb-3">{device.room}</p>

            {/* Status label */}
            <div
              className={`
                inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider
                ${
                  device.status
                    ? 'bg-arya-teal/15 text-arya-teal'
                    : 'bg-arya-text-muted/10 text-arya-text-muted'
                }
              `}
            >
              <div
                className={`w-1 h-1 rounded-full ${
                  device.status ? 'bg-arya-teal animate-pulse-glow' : 'bg-arya-text-muted'
                }`}
              />
              {device.status ? 'Active' : 'Off'}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
