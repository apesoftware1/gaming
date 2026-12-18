/**
 * The audit-log vocabulary: the action and resource-type lists are the document's own enums, so
 * nothing extra is invented. A value that is not in a label map is shown as the raw backend value
 * rather than hidden.
 */
export const AUDIT_ACTIONS = [
  'USER_ROLE_CHANGED',
  'USER_SUSPENDED',
  'USER_REACTIVATED',
  'BOOKING_STATUS_CHANGED',
  'FOOD_ORDER_STATUS_CHANGED',
  'INVENTORY_ADJUSTED',
  'TOURNAMENT_STATUS_CHANGED',
  'REGISTRATION_CREATED',
  'REGISTRATION_STATUS_CHANGED',
  'TOURNAMENT_RESULT_RECORDED',
  'TOURNAMENT_RESULT_CORRECTED',
  'TOURNAMENT_RESULT_REMOVED',
  'TEAM_CREATED',
  'TEAM_UPDATED',
  'TEAM_DISBANDED',
  'TEAM_MEMBER_ADDED',
  'TEAM_MEMBER_REMOVED',
  'TEAM_CAPTAINCY_TRANSFERRED',
  'ADMIN_PANEL_MUTATION',
];

export const RESOURCE_TYPES = [
  'user',
  'booking',
  'food-order',
  'product',
  'product-category',
  'station',
  'tournament',
  'tournament-registration',
  'tournament-result',
  'team',
];

export const ACTION_FILTERS = ['', ...AUDIT_ACTIONS];
export const RESOURCE_TYPE_FILTERS = ['', ...RESOURCE_TYPES];

const ACTION_LABELS = {
  USER_ROLE_CHANGED: 'User role changed',
  USER_SUSPENDED: 'User suspended',
  USER_REACTIVATED: 'User reactivated',
  BOOKING_STATUS_CHANGED: 'Booking status changed',
  FOOD_ORDER_STATUS_CHANGED: 'Food order status changed',
  INVENTORY_ADJUSTED: 'Inventory adjusted',
  TOURNAMENT_STATUS_CHANGED: 'Tournament status changed',
  REGISTRATION_CREATED: 'Registration created',
  REGISTRATION_STATUS_CHANGED: 'Registration status changed',
  TOURNAMENT_RESULT_RECORDED: 'Tournament result recorded',
  TOURNAMENT_RESULT_CORRECTED: 'Tournament result corrected',
  TOURNAMENT_RESULT_REMOVED: 'Tournament result removed',
  TEAM_CREATED: 'Team created',
  TEAM_UPDATED: 'Team updated',
  TEAM_DISBANDED: 'Team disbanded',
  TEAM_MEMBER_ADDED: 'Team member added',
  TEAM_MEMBER_REMOVED: 'Team member removed',
  TEAM_CAPTAINCY_TRANSFERRED: 'Team captaincy transferred',
  ADMIN_PANEL_MUTATION: 'Admin panel mutation',
};

const RESOURCE_TYPE_LABELS = {
  user: 'User',
  booking: 'Booking',
  'food-order': 'Food order',
  product: 'Product',
  'product-category': 'Product category',
  station: 'Station',
  tournament: 'Tournament',
  'tournament-registration': 'Tournament registration',
  'tournament-result': 'Tournament result',
  team: 'Team',
};

export const describeAuditAction = (value) => ACTION_LABELS[value] ?? (value || 'Unknown action');

export const describeResourceType = (value) =>
  RESOURCE_TYPE_LABELS[value] ?? (value || 'Unknown resource');
