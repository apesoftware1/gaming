'use client';

import { useRouter } from 'next/navigation';
import { UtensilsCrossed } from 'lucide-react';
import { SiteShell } from '../../components/SiteShell';
import { OrderHistory } from '../../components/order/OrderHistory';

export default function OrdersPage() {
  const router = useRouter();
  const returnToHome = () => router.push('/');
  const openTournamentHub = () => router.push('/tournaments');

  return (
    <SiteShell
      currentView="orders"
      onOpenTournamentPage={openTournamentHub}
      onGoHome={returnToHome}
    >
      {({ openAuth }) => (
        <main className="pt-28 pb-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <header className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
              <UtensilsCrossed className="w-4 h-4" />
              <span>CAFÉ ORDERS</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase">
              MY <span className="text-[#E10600]">ORDERS</span>
            </h1>
            <p className="text-sm text-gray-400 max-w-xl leading-relaxed">
              Order and payment status are tracked separately — an order can still be awaiting
              café confirmation while its payment is already settled.
            </p>
          </header>

          <OrderHistory onRequireAuth={openAuth} />
        </main>
      )}
    </SiteShell>
  );
}
