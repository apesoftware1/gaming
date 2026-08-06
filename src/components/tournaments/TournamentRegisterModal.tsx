import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Shield, CheckCircle2, Zap, User, Mail, Phone, Gamepad2 } from 'lucide-react';
import { Tournament } from '../../types';

interface TournamentRegisterModalProps {
  tournament: Tournament | null;
  onClose: () => void;
}

export const TournamentRegisterModal: React.FC<TournamentRegisterModalProps> = ({
  tournament,
  onClose,
}) => {
  const [playerHandle, setPlayerHandle] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [teamName, setTeamName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!tournament) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg bg-[#171717] rounded-2xl border border-[#E10600] shadow-[0_0_50px_rgba(225,6,0,0.5)] overflow-hidden p-6 sm:p-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSubmitted ? (
            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
                  <Trophy className="w-4 h-4" />
                  <span>OFFICIAL REGISTRATION</span>
                </div>
                <h3 className="font-heading font-black text-2xl text-white uppercase">
                  {tournament.title}
                </h3>
                <p className="text-xs text-gray-400">
                  {tournament.game} | Prize Pool: <span className="text-[#E10600] font-bold">{tournament.prizePool}</span>
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
                    PLAYER GAMERTAG / HANDLE *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Viper_Valorant#1337"
                      value={playerHandle}
                      onChange={(e) => setPlayerHandle(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-[#E10600] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
                    TEAM / CLAN NAME (OPTIONAL)
                  </label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="e.g. NEXUS Elite Squad"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-[#E10600] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
                      EMAIL ADDRESS *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        required
                        placeholder="player@esports.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-[#E10600] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
                      WHATSAPP NUMBER *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        required
                        placeholder="+27 82 000 0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:border-[#E10600] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-xs text-gray-400 flex items-center justify-between">
                  <span>Entry Fee Due at Check-in:</span>
                  <span className="font-heading font-bold text-[#E10600] text-sm">
                    {tournament.entryFee}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.5)] transition-all flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4 text-yellow-300" />
                  <span>CONFIRM BRACKET SPOT</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-heading font-black text-2xl text-white uppercase">
                SPOT RESERVED!
              </h3>

              <p className="text-xs text-gray-300 max-w-sm mx-auto">
                Your bracket entry ticket for <span className="text-[#E10600] font-bold">{tournament.title}</span> has been confirmed for player <span className="text-white font-bold">{playerHandle}</span>.
              </p>

              <div className="p-4 rounded-xl bg-black border border-white/10 font-mono text-xs text-yellow-400">
                BRACKET PASS #NX-TRN-{Math.floor(1000 + Math.random() * 9000)}
              </div>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white font-heading font-bold text-xs uppercase rounded-xl transition-colors"
              >
                CLOSE WINDOW
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
