import { apiRequest } from '../client';
import { encodeId } from './staffQuery';

/**
 * Station management (STAFF or ADMIN). The public catalogue read lives in `stationsApi.js`;
 * this live listing deliberately bypasses that module's customer-side request cache so a
 * refresh after a write reflects the change rather than a cached response.
 */
export const listStaffStations = () => apiRequest('/stations');

export const createStation = (station) => apiRequest('/stations', { method: 'POST', body: station });

/** Partial update — omitted fields are left unchanged, including `status` and `hourlyRateMinor`. */
export const updateStation = (stationId, changes) =>
  apiRequest(`/stations/${encodeId(stationId)}`, { method: 'PATCH', body: changes });

export const deleteStation = (stationId) =>
  apiRequest(`/stations/${encodeId(stationId)}`, { method: 'DELETE' });
