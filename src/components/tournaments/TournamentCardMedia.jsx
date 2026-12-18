import { Trophy } from 'lucide-react';

/**
 * The tournament API exposes no artwork, so the card uses a neutral placeholder rather than
 * a stock photo that would imply a real tournament poster. The game title is the only label,
 * and it comes from the backend.
 */
export const TournamentCardMedia = ({ gameTitle }) => (
  <div className="relative h-40 bg-black flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-[#171717] via-black to-[#2a0a0a]" />
    <Trophy className="absolute w-28 h-28 text-white/5" />
    <span className="relative font-heading font-black text-xs uppercase tracking-[0.3em] text-gray-500 px-6 text-center">
      {gameTitle ?? 'Tournament'}
    </span>
  </div>
);
