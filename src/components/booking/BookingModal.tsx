import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, CheckCircle2, Zap, User, Phone, Mail, ShieldAlert } from 'lucide-react';
import { GAMING_STATIONS } from '../../data/mockData';
import { GamingStation } from '../../types';
import { StationSelector } from './StationSelector';
import { TimeSelector } from './TimeSelector';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialStationCategory?: 'pc' | 'ps5' | 'vip' | 'stream';
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialStationCategory,
}) => {
  const defaultStation =
    GAMING_STATIONS.find((s) => s.category === initialStationCategory && s.status === 'available') ||
    GAMING_STATIONS[0];

  const [selectedStation, setSelectedStation] = useState<GamingStation>(defaultStation);
  const [selectedDate, setSelectedDate] = useState('2026-08-02');
  const [selectedTime, setSelectedTime] = useState('02:00 PM');
  const [durationHours, setDurationHours] = useState(2);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [isBooked, setIsBooked] = useState(false);
  const [bookingCode, setBookingCode] = useState('');

  useEffect(() => {
    if (initialStationCategory) {
      const matched = GAMING_STATIONS.find(
        (s) => s.category === initialStationCategory && s.status === 'available'
      );
      if (matched) setSelectedStation(matched);
    }
  }, [initialStationCategory]);

  if (!isOpen) return null;

  const rateNum = parseInt(selectedStation.hourlyRate.replace('R', ''), 10) || 30;
  const totalPrice = rateNum * durationHours;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `NX-RIG-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingCode(code);
    setIsBooked(true);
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
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {!isBooked ? (
            <div className="space-y-6">
              {/* Modal Header */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
                  <Calendar className="w-4 h-4" />
                  <span>STATION RESERVATION</span>
                </div>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase">
                  BOOK YOUR <span className="text-[#E10600]">GAMING RIG</span>
                </h2>
                <p className="text-xs text-gray-400">
                  Select station, date, time and duration. Payment is handled on arrival at venue.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Station Selector */}
                <StationSelector
                  selectedStationId={selectedStation.id}
                  onSelectStation={(st) => setSelectedStation(st)}
                />

                {/* 2. Date & Time Selector */}
                <TimeSelector
                  selectedDate={selectedDate}
                  selectedTime={selectedTime}
                  durationHours={durationHours}
                  onDateChange={setSelectedDate}
                  onTimeChange={setSelectedTime}
                  onDurationChange={setDurationHours}
                />

                {/* 3. Personal Info */}
                <div className="space-y-3">
                  <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider">
                    PLAYER CONTACT DETAILS *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#E10600] focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="WhatsApp Mobile"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#E10600] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:border-[#E10600] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Total Summary */}
                <div className="p-4 rounded-2xl bg-black border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider block">
                      TOTAL SESSION PASS
                    </span>
                    <span className="text-xs font-heading font-bold text-white">
                      {selectedStation.name} ({durationHours} hrs)
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-heading font-black text-[#E10600] text-2xl">
                      R{totalPrice} ZAR
                    </span>
                  </div>
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  className="w-full py-4 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_25px_rgba(225,6,0,0.6)] transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 text-yellow-300" />
                  <span>CONFIRM INSTANT RESERVATION</span>
                </button>
              </form>
            </div>
          ) : (
            /* Confirmation Pass Ticket */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-heading font-extrabold text-[#E10600] tracking-widest uppercase">
                  RESERVATION GUARANTEED
                </span>
                <h3 className="font-heading font-black text-3xl text-white uppercase">
                  SEE YOU AT THE ARENA!
                </h3>
              </div>

              <div className="p-6 rounded-2xl bg-black border border-white/10 max-w-md mx-auto space-y-3 text-left">
                <div className="flex justify-between items-center text-xs border-b border-white/10 pb-2">
                  <span className="text-gray-400">PASS CODE:</span>
                  <span className="font-mono font-bold text-yellow-400">{bookingCode}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-b border-white/10 pb-2">
                  <span className="text-gray-400">GAMER NAME:</span>
                  <span className="font-heading font-bold text-white">{fullName}</span>
                </div>
                <div className="flex justify-between items-center text-xs border-b border-white/10 pb-2">
                  <span className="text-gray-400">ASSIGNED RIG:</span>
                  <span className="font-heading font-bold text-[#E10600]">{selectedStation.name}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-400">DATE & TIME:</span>
                  <span className="font-heading font-bold text-white">
                    {selectedDate} @ {selectedTime} ({durationHours} hrs)
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Please present this pass code at the NEXUS front reception upon arrival. Station held for 15 mins post start time.
              </p>

              <button
                onClick={() => {
                  setIsBooked(false);
                  onClose();
                }}
                className="px-8 py-3 bg-[#E10600] hover:bg-red-700 text-white font-heading font-extrabold text-xs tracking-widest uppercase rounded-xl transition-all shadow-[0_0_15px_rgba(225,6,0,0.4)]"
              >
                DONE & CLOSE
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
