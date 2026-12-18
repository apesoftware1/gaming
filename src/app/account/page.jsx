'use client';

import { useRouter } from 'next/navigation';
import { UserRound } from 'lucide-react';
import { SiteShell } from '../../components/SiteShell';
import { AccountOverview } from '../../components/account/AccountOverview';

export default function AccountPage() {
  const router = useRouter();
  const returnToHome = () => router.push('/');
  const openTournamentHub = () => router.push('/tournaments');

  return (
    <SiteShell
      currentView="account"
      onOpenTournamentPage={openTournamentHub}
      onGoHome={returnToHome}
    >
      {({ openAuth }) => (
        <main className="pt-28 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <header className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
              <UserRound className="w-4 h-4" />
              <span>YOUR ACCOUNT</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase">
              MY <span className="text-[#E10600]">ACCOUNT</span>
            </h1>
            <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
              Your profile as the venue holds it. You can update your display name and the optional
              details below; email, role and status are managed by the venue.
            </p>
          </header>

          <AccountOverview onRequireAuth={openAuth} />
        </main>
      )}
    </SiteShell>
  );
}
