/**
 * Presentation helpers for customer administration. Values are shown as the backend reports them;
 * only the label is human-facing, the underlying enum value is never changed.
 */
const ROLES = ['CUSTOMER', 'STAFF', 'ADMIN'];
const ROLE_LABELS = { CUSTOMER: 'Customer', STAFF: 'Staff', ADMIN: 'Administrator' };
const STATUS_LABELS = { ACTIVE: 'Active', SUSPENDED: 'Suspended' };

export const CUSTOMER_ROLE_OPTIONS = ROLES;
export const ROLE_FILTERS = ['', ...ROLES];
export const STATUS_FILTERS = ['', 'ACTIVE', 'SUSPENDED'];

const up = (value) => String(value ?? '').toUpperCase();

export const describeCustomerRole = (value) =>
  ROLE_LABELS[up(value)] ?? (value ? up(value) : 'Unknown');

export const describeCustomerStatus = (value) =>
  STATUS_LABELS[up(value)] ?? (value ? up(value) : 'Unknown');

export const isCustomerSuspended = (customer) => up(customer?.status) === 'SUSPENDED';

export const customerDisplayName = (customer) =>
  customer?.displayName?.trim() || customer?.email || 'Customer';
