export const STATION_TYPE_OPTIONS = ['PC', 'CONSOLE', 'VR', 'SIM_RACING'];
export const STATION_STATUS_OPTIONS = ['AVAILABLE', 'IN_USE', 'MAINTENANCE', 'OUT_OF_SERVICE'];

const STATION_STATUS_LABELS = {
  AVAILABLE: 'Available',
  IN_USE: 'In use',
  MAINTENANCE: 'Maintenance',
  OUT_OF_SERVICE: 'Out of service',
};

export const describeStationStatus = (status) =>
  STATION_STATUS_LABELS[String(status ?? '').toUpperCase()] ?? String(status ?? 'Unknown');

export const stationFormFrom = (station = {}) => ({
  code: station.code ?? '',
  name: station.name ?? '',
  description: station.description ?? '',
  type: station.type ?? 'PC',
  status: station.status ?? 'AVAILABLE',
  onlineBookable: station.onlineBookable === true,
  minBookingMinutes: station.minBookingMinutes ?? 60,
  maxBookingMinutes: station.maxBookingMinutes ?? 120,
  hourlyRateMinor: station.hourlyRateMinor === null || station.hourlyRateMinor === undefined
    ? ''
    : String(station.hourlyRateMinor),
});

/**
 * Builds a station create/edit payload. `hourlyRateMinor` is a whole number of MINOR units
 * (15000 = R150.00) and is never derived from a major-unit price. An empty rate is submitted as
 * `null` so the backend clears it. `description` is sent only when the operator typed one.
 */
export const buildStationPayload = (form) => {
  const payload = {
    code: form.code.trim(),
    name: form.name.trim(),
    type: form.type,
    status: form.status,
    onlineBookable: Boolean(form.onlineBookable),
    minBookingMinutes: Number(form.minBookingMinutes),
    maxBookingMinutes: Number(form.maxBookingMinutes),
    hourlyRateMinor: form.hourlyRateMinor === '' ? null : Number(form.hourlyRateMinor),
  };
  if (form.description.trim()) payload.description = form.description.trim();
  return payload;
};

export const validateStationForm = (form) => {
  const errors = {};
  const min = Number(form.minBookingMinutes);
  const max = Number(form.maxBookingMinutes);

  if (!form.code.trim()) errors.code = 'A station code is required.';
  if (!form.name.trim()) errors.name = 'A station name is required.';
  if (!Number.isInteger(min) || min <= 0) {
    errors.minBookingMinutes = 'Minimum minutes must be a positive whole number.';
  }
  if (!Number.isInteger(max) || max <= 0) {
    errors.maxBookingMinutes = 'Maximum minutes must be a positive whole number.';
  } else if (Number.isInteger(min) && max < min) {
    errors.maxBookingMinutes = 'Maximum minutes cannot be less than the minimum.';
  }
  if (form.hourlyRateMinor !== '') {
    const rate = Number(form.hourlyRateMinor);
    if (!Number.isInteger(rate) || rate < 0) {
      errors.hourlyRateMinor = 'Enter whole minor units — 15000 is R150.00.';
    }
  }
  // A station can never be advertised for online booking without a positive configured rate,
  // so switching the flag on without one is refused here as well as by the backend.
  if (form.onlineBookable && form.hourlyRateMinor === '' && !errors.hourlyRateMinor) {
    errors.hourlyRateMinor = 'Online booking needs a positive hourly rate in minor units.';
  }
  return errors;
};

export const hasFormErrors = (errors) => Object.keys(errors).length > 0;
