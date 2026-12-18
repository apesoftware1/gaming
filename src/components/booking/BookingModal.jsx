'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar } from 'lucide-react';
import { useAuth } from '../../lib/auth/useAuth';
import { BookingForm } from './BookingForm';
import { BookingConfirmation } from './BookingConfirmation';

/**
 * Hosts the booking journey. It only advances to the confirmation view once the
 * backend has actually created a booking — there is no simulated success path — and
 * the created record is cleared on close so a later visit starts fresh.
 */
export const BookingModal = ({ isOpen, onClose, initialSelection, onRequireAuth }) => {
  const { status } = useAuth();
  const [createdBooking, setCreatedBooking] = useState(null);

  useEffect(() => {
    if (!isOpen) setCreatedBooking(null);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setCreatedBooking(null);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-2xl bg-[#171717] rounded-3xl border border-[#E10600] shadow-[0_0_50px_rgba(225,6,0,0.5)] overflow-hidden my-8 p-6 sm:p-8"
        >
          <button
            onClick={handleClose}
            aria-label="Close"
            className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {createdBooking ? (
            <BookingConfirmation
              booking={createdBooking.booking}
              station={createdBooking.station}
              onDone={handleClose}
            />
          ) : (
            <div className="space-y-6">
              <header className="space-y-1">
                <div className="flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
                  <Calendar className="w-4 h-4" />
                  <span>STATION RESERVATION</span>
                </div>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase">
                  BOOK YOUR <span className="text-[#E10600]">STATION</span>
                </h2>
                <p className="text-xs text-gray-400">
                  Pick a station, date, time and duration. Payment is completed through secure hosted
                  checkout after your booking is created.
                </p>
              </header>

              <BookingForm
                preferredSelection={initialSelection}
                onBookingCreated={setCreatedBooking}
                onRequireAuth={onRequireAuth}
                isAuthenticated={status === 'authenticated'}
              />
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
