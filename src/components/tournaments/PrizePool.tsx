import React from 'react';
import { Trophy, Award, Coins } from 'lucide-react';

interface PrizePoolProps {
  amount: string;
}

export const PrizePool: React.FC<PrizePoolProps> = ({ amount }) => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#E10600]/20 border border-[#E10600]/40 text-[#E10600] font-heading font-black text-sm tracking-wider uppercase shadow-[0_0_10px_rgba(225,6,0,0.3)]">
      <Trophy className="w-4 h-4 text-yellow-400 animate-bounce" />
      <span>PRIZE POOL: {amount}</span>
    </div>
  );
};
