'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SiteShell } from '../../../components/SiteShell';
import { TournamentDetail } from '../../../components/tournaments/TournamentDetail';

export default function TournamentDetailPage() {
  const params = useParams();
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
        <main className="pt-28 pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <Link
              href="/tournaments"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171717] hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-all font-heading font-extrabold text-xs uppercase tracking-wider group"
            >
              <ArrowLeft className="w-4 h-4 text-[#E10600] group-hover:-translate-x-1 transition-transform" />
              <span>ALL TOURNAMENTS</span>
            </Link>
            <Link
              href="/my-tournaments"
              className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
            >
              <span>MY TOURNAMENTS</span>
            </Link>
          </div>

          <TournamentDetail tournamentId={params.id} onRequireAuth={openAuth} />
        </main>
      )}
    </SiteShell>
  );
}
