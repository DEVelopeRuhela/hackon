export interface Device {
  id: string;
  name: string;
  icon: string;
  status: boolean;
  room: string;
}

export interface AgentEvent {
  type: string;
  agent?: string;
  message?: string;
  severity?: 'info' | 'success' | 'warning' | 'alert';
  device_updates?: Record<string, Device>;
  devices?: Device[];
  device?: Device;
  scenario?: string;
  name?: string;
  timestamp: number;
}

export type Scenario = 'morning' | 'cooker' | 'water' | 'powercut';

export interface ScenarioInfo {
  id: Scenario;
  name: string;
  description: string;
  icon: string;
}

export const SCENARIOS: ScenarioInfo[] = [
  {
    id: 'morning',
    name: 'Morning Pooja',
    description: 'Geyser + temple light automation based on the Sharma family\'s 7 AM routine',
    icon: '🙏',
  },
  {
    id: 'cooker',
    name: 'Pressure Cooker',
    description: 'Auto-shutoff after 3 whistles — dal recipe detection',
    icon: '♨️',
  },
  {
    id: 'water',
    name: 'Water Motor',
    description: 'Tank level monitoring with municipal supply window optimization',
    icon: '💧',
  },
  {
    id: 'powercut',
    name: 'Power Cut',
    description: 'Emergency inverter activation and load-shedding protocol',
    icon: '⚡',
  },
];
