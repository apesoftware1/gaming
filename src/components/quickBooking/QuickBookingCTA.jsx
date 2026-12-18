'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, Zap } from 'lucide-react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listStations } from '../../lib/api/stationsApi';
import { getStationTypePresentation, listStationTypes } from '../stations/stationPresentation';
import { BookingSelector } from './BookingSelector';

const TICKER_ITEMS = [
  'Live station availability',
  'Secure hosted checkout',
  'Bookings saved to your account',
];

/**
 * Entry point into the booking journey. The setup choices come from the live station
 * catalogue, so a setup is only offered when the venue actually publishes one. The
 * duration and exact start time are station-specific and are therefore chosen in the
 * booking form against real availability, not here.
 */
export const QuickBookingCTA = ({ onOpenBookingWithCategory }) => {
  const stationsResource = useApiResource(() => listStations(), []);
  const [selectedStationType, setSelectedStationType] = useState(null);

  const categories = useMemo(
    () =>
      listStationTypes(stationsResource.data ?? []).map((type) => ({
        id: type,
        ...getStationTypePresentation(type),
      })),
    [stationsResource.data],
  );

  const activeType = selectedStationType ?? categories[0]?.id ?? null;

  return (
    <section id="quick-cta" className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#171717] rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden">
        {/* Glowing Red Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E10600] to-transparent" />

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 lg:gap-10">
          {/* Left Title */}
          <div className="lg:w-4/12 space-y-2">
            <div className="flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs tracking-widest uppercase">
              <Zap className="w-4 h-4 animate-pulse text-[#E10600]" />
              <span>INSTANT RESERVATION</span>
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white uppercase tracking-tight leading-tight">
              QUICK <span className="text-[#E10600] text-glow-red">STATION</span> SELECTOR
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Pick a setup, then choose your date, time and session length from live
              availability.
            </p>
          </div>

          <BookingSelector
            categories={categories}
            isLoadingCategories={stationsResource.status === 'loading'}
            selectedStationType={activeType}
            onSelectStationType={setSelectedStationType}
            onReserve={onOpenBookingWithCategory}
          />
        </div>

        {/* Live Ticker Banner */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-gray-300">
          {TICKER_ITEMS.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
