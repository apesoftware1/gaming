'use client';

import { useRouter } from 'next/navigation';
import { SiteShell } from '../../components/SiteShell';
import { TournamentPage } from '../../components/tournaments/TournamentPage';

export default function TournamentHubPage() {
  const router = useRouter();
  const returnToHome = () => router.push('/');
  const openTournamentHub = () => router.push('/tournaments');

  return (
    <SiteShell currentView="tournaments" onOpenTournamentPage={openTournamentHub} onGoHome={returnToHome}>
      {() => <TournamentPage onBackToHome={returnToHome} />}
    </SiteShell>
  );
}
