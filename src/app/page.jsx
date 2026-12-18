'use client';

import { useRouter } from 'next/navigation';
import { SiteShell } from '../components/SiteShell';
import { HomeView } from '../HomeView';

export default function HomePage() {
  const router = useRouter();
  const openTournamentHub = () => router.push('/tournaments');
  const returnToHome = () => router.push('/');

  return (
    <SiteShell currentView="home" onOpenTournamentPage={openTournamentHub} onGoHome={returnToHome}>
      {({ openBooking, openAuth }) => (
        <HomeView
          onOpenBooking={openBooking}
          onOpenAuth={openAuth}
          onOpenTournamentPage={openTournamentHub}
        />
      )}
    </SiteShell>
  );
}
