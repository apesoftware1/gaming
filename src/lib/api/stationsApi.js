import { apiRequest } from './client';

// The availability response reports Africa/Johannesburg, so the date sent to the
// endpoint must be the venue's civil date rather than the visitor's; otherwise a
// customer browsing from another timezone could request the wrong day.
export const VENUE_TIMEZONE = 'Africa/Johannesburg';

export const getVenueDate = (timeZone = VENUE_TIMEZONE) =>
  new Intl.DateTimeFormat('en-CA', { timeZone }).format(new Date());

// Stations are a slow-changing public catalogue, so one request (and its result) is
// shared across every consumer on the page instead of issuing one call per component.
// A failed request is evicted so a later reload can retry.
const stationRequests = new Map();

export const listStations = ({ type } = {}) => {
  const key = type ?? '';

  if (!stationRequests.has(key)) {
    const query = type ? `?type=${encodeURIComponent(type)}` : '';
    const request = apiRequest(`/stations${query}`)
      .then((response) => (Array.isArray(response?.data) ? response.data : []))
      .catch((error) => {
        stationRequests.delete(key);
        throw error;
      });
    stationRequests.set(key, request);
  }

  return stationRequests.get(key);
};

export const getStation = (stationId) => apiRequest(`/stations/${encodeURIComponent(stationId)}`);

/**
 * Availability for a venue date. `stationId` and `durationMinutes` narrow the window
 * to what the customer actually intends to book, because the backend only marks a
 * slot available when the whole requested duration fits.
 */
export const getStationAvailability = (date, { stationId, durationMinutes, type, onlyAvailable } = {}) => {
  const params = new URLSearchParams({ date });
  if (stationId) params.set('stationId', stationId);
  if (type) params.set('type', type);
  if (durationMinutes) params.set('durationMinutes', String(durationMinutes));
  if (onlyAvailable) params.set('onlyAvailable', 'true');
  return apiRequest(`/stations/availability?${params.toString()}`);
};
