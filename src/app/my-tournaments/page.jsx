'use client';

import { useRouter } from 'next/navigation';
import { Trophy } from 'lucide-react';
import { SiteShell } from '../../components/SiteShell';
import { RegistrationHistory } from '../../components/tournaments/RegistrationHistory';

export default function MyTournamentsPage() {
  const router = useRouter();
  const returnToHome = () => router.push('/');
  const openTournamentHub = () => router.push('/tournaments');

  return (
    <SiteShell
      currentView="tournaments"
      onOpenTournamentPage={openTournamentHub}
      onGoHome={returnToHome}
    >
      {({ openAuth }) => (
        <main className="pt-28 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <header className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
              <Trophy className="w-4 h-4" />
              <span>YOUR COMPETITION ENTRIES</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase">
              MY <span className="text-[#E10600]">TOURNAMENTS</span>
            </h1>
            <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
              Your entry and its payment are tracked separately — a free entry is confirmed
              immediately, while a paid entry holds its place until the backend confirms payment.
            </p>
          </header>

          <RegistrationHistory onRequireAuth={openAuth} />
        </main>
      )}
    </SiteShell>
  );
}
