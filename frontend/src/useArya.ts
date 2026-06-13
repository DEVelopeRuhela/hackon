import { useEffect, useRef, useState, useCallback } from 'react';
import type { Device, AgentEvent } from './types';

const WS_URL = `${window.location.protocol === 'https:' ? 'wss' : 'ws'}://${window.location.host}/ws/events`;

export function useArya() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [connected, setConnected] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectRef = useRef<ReturnType<typeof setTimeout>>();

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      setConnected(true);
    };

    ws.onmessage = (e) => {
      const data: AgentEvent = JSON.parse(e.data);

      switch (data.type) {
        case 'init':
          if (data.devices) setDevices(data.devices);
          break;

        case 'device_update':
          if (data.device) {
            setDevices(prev =>
              prev.map(d => (d.id === data.device!.id ? data.device! : d))
            );
          }
          break;

        case 'agent_event':
          setEvents(prev => [...prev, data]);
          // Apply device updates from agent events
          if (data.device_updates) {
            const updates = data.device_updates;
            setDevices(prev =>
              prev.map(d => (updates[d.id] ? { ...d, ...updates[d.id] } : d))
            );
          }
          break;

        case 'simulation_start':
          setSimulating(true);
          setEvents(prev => [...prev, data]);
          break;

        case 'simulation_end':
          setSimulating(false);
          setEvents(prev => [...prev, data]);
          break;

        case 'reset':
          if (data.devices) setDevices(data.devices);
          setEvents([]);
          break;

        case 'pong':
          break;
      }
    };

    ws.onclose = () => {
      setConnected(false);
      reconnectRef.current = setTimeout(connect, 2000);
    };

    ws.onerror = () => {
      ws.close();
    };
  }, []);

  useEffect(() => {
    connect();
    // Heartbeat
    const hb = setInterval(() => {
      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send('ping');
      }
    }, 15000);

    return () => {
      clearInterval(hb);
      clearTimeout(reconnectRef.current);
      wsRef.current?.close();
    };
  }, [connect]);

  const simulate = useCallback(async (scenario: string) => {
    await fetch(`/api/simulate/${scenario}`, { method: 'POST' });
  }, []);

  const toggleDevice = useCallback(async (deviceId: string) => {
    await fetch(`/api/devices/${deviceId}/toggle`, { method: 'POST' });
  }, []);

  const resetAll = useCallback(async () => {
    await fetch('/api/reset', { method: 'POST' });
  }, []);

  const clearLog = useCallback(() => {
    setEvents([]);
  }, []);

  return { devices, events, connected, simulating, simulate, toggleDevice, resetAll, clearLog };
}
