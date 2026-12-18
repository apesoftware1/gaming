import { apiRequest } from '../client';
import { toQuery } from './staffQuery';

/**
 * Audit logs (ADMIN only). The trail is append-only and strictly read-only — there is no create,
 * edit or delete path. `from`/`to` are venue-local `YYYY-MM-DD` and the backend caps the window
 * at 366 days; a `429 RATE_LIMITED` (with `details.retryAfterSeconds`) is handled by the caller.
 */
export const listAuditLogs = ({
  page,
  pageSize,
  from,
  to,
  action,
  resourceType,
  resourceId,
  actorUserId,
  requestId,
} = {}) =>
  apiRequest(
    `/staff/audit-logs${toQuery({
      page,
      pageSize,
      from,
      to,
      action,
      resourceType,
      resourceId,
      actorUserId,
      requestId,
    })}`,
  );
