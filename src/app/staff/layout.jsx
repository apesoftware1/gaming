'use client';

import { useRouter } from 'next/navigation';
import { SiteShell } from '../../components/SiteShell';
import { StaffPortal } from '../../components/staff/StaffPortal';

/**
 * Shared layout for the staff route group. It reuses the existing site chrome — including the
 * existing auth modal, so an anonymous visitor gets the established sign-in experience — and
 * delegates the staff gate and navigation to `StaffPortal`.
 */
export default function StaffLayout({ children }) {
  const router = useRouter();

  return (
    <SiteShell
      currentView="staff"
      onOpenTournamentPage={() => router.push('/tournaments')}
      onGoHome={() => router.push('/')}
    >
      {({ openAuth }) => <StaffPortal onRequireAuth={openAuth}>{children}</StaffPortal>}
    </SiteShell>
  );
}
