import {
  LayoutDashboard,
  Ticket,
  Receipt,
  Monitor,
  Trophy,
  Users,
  Package,
  UsersRound,
  ScrollText,
} from 'lucide-react';
import { ACCESS_ROLES, normaliseRole } from './staffAccess';

export const STAFF_NAV_ITEMS = [
  { area: 'dashboard', name: 'Dashboard', href: '/staff', icon: LayoutDashboard },
  { area: 'bookings', name: 'Bookings', href: '/staff/bookings', icon: Ticket },
  { area: 'foodOrders', name: 'Food orders', href: '/staff/food-orders', icon: Receipt },
  { area: 'stations', name: 'Stations', href: '/staff/stations', icon: Monitor },
  { area: 'tournaments', name: 'Tournaments', href: '/staff/tournaments', icon: Trophy },
  { area: 'customers', name: 'Customers', href: '/staff/customers', icon: Users },
  { area: 'catalogue', name: 'Catalogue', href: '/staff/catalogue', icon: Package },
  { area: 'teams', name: 'Teams', href: '/staff/teams', icon: UsersRound },
  { area: 'audit', name: 'Audit log', href: '/staff/audit', icon: ScrollText },
];

/**
 * Only the staff entries the authenticated role is permitted to access are offered, so an
 * ADMIN sees the dashboard and stations but never a STAFF-only queue it cannot operate.
 */
export const visibleStaffNavItems = (role) => {
  const normalised = normaliseRole(role);
  return STAFF_NAV_ITEMS.filter((item) => (ACCESS_ROLES[item.area] ?? []).includes(normalised));
};

export const canOpenStaffPortal = (role) => visibleStaffNavItems(role).length > 0;
