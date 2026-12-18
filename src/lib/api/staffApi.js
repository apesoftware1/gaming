/**
 * Staff operations API surface, organised by the operational areas documented for M7 and M8:
 * dashboard reports, booking operations, food order operations, station management, tournament
 * administration (M7), plus customer administration, catalogue and inventory, team administration
 * and audit logs (M8). Each area lives in its own module under `./staff/`; this file is the single
 * import point the operations portal uses.
 *
 * Only documented endpoints are exposed. The verified staff booking contract exposes a status
 * operation but no booking-list endpoint — see `./staff/bookingOps.js` for the recorded
 * limitation. Nothing here invents an endpoint, a permission or a business rule.
 */
export { getDashboardReport, getVenueReport } from './staff/reportOps';

export { changeBookingStatus } from './staff/bookingOps';

export { listStaffFoodOrders, getStaffFoodOrder, updateFoodOrderStatus } from './staff/foodOrderOps';

export { listStaffStations, createStation, updateStation, deleteStation } from './staff/stationOps';

export {
  listStaffTournaments,
  getStaffTournament,
  createTournament,
  updateTournament,
  changeTournamentStatus,
  listTournamentRegistrations,
  changeRegistrationStatus,
  listTournamentResults,
  createTournamentResult,
  getTournamentReport,
} from './staff/tournamentOps';

export {
  listCustomers,
  getCustomer,
  suspendCustomer,
  reactivateCustomer,
  changeCustomerRole,
} from './staff/customerOps';

export {
  listCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  activateCategory,
  deactivateCategory,
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  publishProduct,
  unpublishProduct,
  changeProductAvailability,
} from './staff/catalogueOps';

export { adjustStock, listStockMovements } from './staff/inventoryOps';

export {
  listTeams,
  getTeam,
  createTeam,
  updateTeam,
  disbandTeam,
  addTeamMember,
  removeTeamMember,
  transferCaptaincy,
} from './staff/teamOps';

export { listAuditLogs } from './staff/auditOps';
