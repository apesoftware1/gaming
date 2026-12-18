'use client';

import { useState } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { getMyProfile } from '../../lib/api/customersApi';
import { ApiError } from '../../lib/api/ApiError';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { AccountIdentityCard } from './AccountIdentityCard';
import { ProfileEditForm } from './ProfileEditForm';
import { AccountLinks } from './AccountLinks';
import { AccountSignInPrompt } from './AccountSignInPrompt';

/**
 * Reads the authenticated customer's profile from the backend and holds the accepted result, so
 * a successful save is reflected immediately from the backend's own response rather than from a
 * locally assumed copy. The whole area is behind the session, so a 401 becomes a sign-in prompt.
 */
export const AccountOverview = ({ onRequireAuth }) => {
  const resource = useApiResource(() => getMyProfile(), []);
  const [savedProfile, setSavedProfile] = useState(null);

  if (resource.status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading your account" />;
  }

  if (resource.status === 'error') {
    const isUnauthenticated =
      resource.error instanceof ApiError && resource.error.code === 'UNAUTHENTICATED';

    if (isUnauthenticated) {
      return (
        <AccountSignInPrompt
          onRequireAuth={onRequireAuth}
          message="Sign in to view and manage your Game Arena account."
        />
      );
    }

    return (
      <SectionStateMessage
        tone="error"
        title="Account unavailable"
        message="We could not load your account right now. Please try again."
        onRetry={resource.reload}
      />
    );
  }

  const profile = savedProfile ?? resource.data;

  return (
    <div className="space-y-6">
      <AccountIdentityCard profile={profile} />
      <ProfileEditForm profile={profile} onUpdated={setSavedProfile} onRequireAuth={onRequireAuth} />
      <AccountLinks />
    </div>
  );
};
