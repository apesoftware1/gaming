'use client';

import { useRouter } from 'next/navigation';
import { Bell } from 'lucide-react';
import { SiteShell } from '../../../components/SiteShell';
import { NotificationList } from '../../../components/account/NotificationList';

export default function NotificationsPage() {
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
              <Bell className="w-4 h-4" />
              <span>YOUR NOTIFICATIONS</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase">
              NOTIFICATION <span className="text-[#E10600]">CENTRE</span>
            </h1>
            <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
              Everything the venue has told your account, newest first. Announcements are shared with
              everyone they concern, so they carry no per-account read state.
            </p>
          </header>

          <NotificationList onRequireAuth={openAuth} />
        </main>
      )}
    </SiteShell>
  );
}
