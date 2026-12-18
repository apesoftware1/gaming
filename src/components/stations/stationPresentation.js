import { Gauge, Gamepad2, Glasses, Monitor } from 'lucide-react';

// Backend station type enums, mapped to public-facing labels and icons. These describe
// the kind of station only; hardware specifications are not exposed by the API.
const TYPE_PRESENTATION = {
  PC: { label: 'Gaming PC', icon: Monitor },
  CONSOLE: { label: 'Console Lounge', icon: Gamepad2 },
  SIM_RACING: { label: 'Sim Racing', icon: Gauge },
  VR: { label: 'VR Station', icon: Glasses },
};

const UNKNOWN_TYPE = { label: 'Station', icon: Monitor };

export const getStationTypePresentation = (type) => TYPE_PRESENTATION[type] ?? { ...UNKNOWN_TYPE, label: type ?? UNKNOWN_TYPE.label };

export const listStationTypes = (stations) => {
  const seen = new Set();
  const types = [];
  for (const station of stations) {
    if (station.type && !seen.has(station.type)) {
      seen.add(station.type);
      types.push(station.type);
    }
  }
  return types;
};
