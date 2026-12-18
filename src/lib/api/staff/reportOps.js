import { apiRequest } from '../client';

/**
 * Venue reports are readable by STAFF or ADMIN ("venue reports are readable by staff and
 * administrators only"). These are the documented report paths; no other report endpoint is
 * assumed and no figure is derived on the client.
 */
const REPORT_PATHS = {
  dashboard: '/staff/reports/dashboard',
  stations: '/staff/reports/stations',
  stationUtilisation: '/staff/reports/stations/utilisation',
  bookings: '/staff/reports/bookings',
  foodSales: '/staff/reports/food-sales',
  inventory: '/staff/reports/inventory',
  payments: '/staff/reports/payments',
  paymentAttempts: '/staff/reports/payments/attempts',
  customers: '/staff/reports/customers',
  tournaments: '/staff/reports/tournaments',
};

export const getDashboardReport = () => apiRequest(REPORT_PATHS.dashboard);

/** Reads one documented venue report by its `REPORT_PATHS` key. */
export const getVenueReport = (key) => {
  const path = REPORT_PATHS[key];
  if (!path) throw new Error(`Unknown venue report: ${key}`);
  return apiRequest(path);
};
