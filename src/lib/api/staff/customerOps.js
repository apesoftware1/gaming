import { apiRequest } from '../client';
import { toQuery, encodeId } from './staffQuery';

/**
 * Customer administration. Listing, detail, suspend and reactivate are STAFF or ADMIN; the role
 * change is administrator-only (`ChangeCustomerRoleDto { role }`). Every safeguard is the
 * backend's to enforce — this module only speaks the documented contract.
 */
export const listCustomers = ({ page, pageSize, status, role, search } = {}) =>
  apiRequest(`/staff/customers${toQuery({ page, pageSize, status, role, search })}`);

export const getCustomer = (customerId) =>
  apiRequest(`/staff/customers/${encodeId(customerId)}`);

/** Suspend / reactivate take no request body. */
export const suspendCustomer = (customerId) =>
  apiRequest(`/staff/customers/${encodeId(customerId)}/suspend`, { method: 'POST' });

export const reactivateCustomer = (customerId) =>
  apiRequest(`/staff/customers/${encodeId(customerId)}/reactivate`, { method: 'POST' });

export const changeCustomerRole = (customerId, role) =>
  apiRequest(`/staff/customers/${encodeId(customerId)}/role`, { method: 'PATCH', body: { role } });
