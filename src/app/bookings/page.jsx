'use client';

import { useRouter } from 'next/navigation';
import { Ticket } from 'lucide-react';
import { SiteShell } from '../../components/SiteShell';
import { BookingHistory } from '../../components/booking/BookingHistory';

export default function BookingsPage() {
  const router = useRouter();
  const returnToHome = () => router.push('/');
  const openTournamentHub = () => router.push('/tournaments');

  return (
    <SiteShell
      currentView="bookings"
      onOpenTournamentPage={openTournamentHub}
      onGoHome={returnToHome}
    >
      {({ openAuth }) => (
        <main className="pt-28 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <header className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
              <Ticket className="w-4 h-4" />
              <span>YOUR RESERVATIONS</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase">
              MY <span className="text-[#E10600]">BOOKINGS</span>
            </h1>
            <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
              Booking confirmation and payment are tracked separately — a booking can still be
              awaiting venue confirmation while its payment is already settled.
            </p>
          </header>

          <BookingHistory onRequireAuth={openAuth} />
        </main>
      )}
    </SiteShell>
  );
}
