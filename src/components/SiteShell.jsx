'use client';

import { useState } from 'react';
import { Navbar } from './navbar/Navbar';
import { Footer } from './footer/Footer';
import { BookingModal } from './booking/BookingModal';
import { AuthModal } from './auth/AuthModal';
import { FloatingWhatsApp } from './ui/FloatingWhatsApp';

/**
 * Shared chrome for every route: navbar, footer, floating WhatsApp CTA and the
 * global booking modal. The modal lives here (not in a single page) so any
 * route can open it through the `openBooking` render prop instead of drilling
 * callbacks through every section component.
 */
export const SiteShell = ({ currentView, onOpenTournamentPage, onGoHome, children }) => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingSelection, setBookingSelection] = useState(undefined);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const openBooking = (selection) => {
    setBookingSelection(selection);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#E10600] selection:text-white relative">
      <Navbar
        onOpenBooking={() => openBooking()}
        onOpenTournamentPage={onOpenTournamentPage}
        onGoHome={onGoHome}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        currentView={currentView}
      />
      {children({ openBooking, openAuth: () => setIsAuthModalOpen(true) })}
      <Footer />
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialSelection={bookingSelection}
        onRequireAuth={() => setIsAuthModalOpen(true)}
      />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <FloatingWhatsApp />
    </div>
  );
};
