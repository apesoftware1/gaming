'use client';

import { useAuth } from '../../lib/auth/useAuth';
import { ALL_STAFF_ROLES, resolveStaffAccess } from '../../lib/staff/staffAccess';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { AccountSignInPrompt } from '../account/AccountSignInPrompt';
import { StaffNav } from './StaffNav';

/**
 * Gate and chrome shared by every staff route. An anonymous visitor gets the existing sign-in
 * experience, a suspended account gets nothing, and only an authenticated STAFF/ADMIN reaches the
 * portal. The per-area role check still runs inside each page, because the areas do not share one
 * role set. These checks are presentation only — the backend authorises every request.
 */
export const StaffPortal = ({ onRequireAuth, children }) => {
  const { status, user } = useAuth();
  const access = resolveStaffAccess(status, user, ALL_STAFF_ROLES);

  if (access === 'loading') {
    return <SectionStateMessage tone="loading" title="Checking your access" />;
  }

  if (access === 'anonymous') {
    return (
      <AccountSignInPrompt
        onRequireAuth={onRequireAuth}
        message="Sign in with your venue staff account to open the operations portal."
      />
    );
  }

  if (access === 'suspended') {
    return (
      <SectionStateMessage
        tone="error"
        title="Account suspended"
        message="This account is suspended, so the operations portal is unavailable. Please contact an administrator."
      />
    );
  }

  if (access === 'forbidden') {
    return (
      <SectionStateMessage
        tone="error"
        title="Staff access required"
        message="Your account does not hold a role that can open the operations portal."
      />
    );
  }

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 pt-28 pb-24 sm:px-6 lg:grid-cols-[220px_1fr] lg:items-start lg:gap-10 lg:px-8">
      <StaffNav role={user.role} />
      <div className="min-w-0 space-y-8">{children}</div>
    </div>
  );
};
