import React, { useState } from 'react';
import { GAMING_STATIONS } from '../../data/mockData';
import { GamingStation } from '../../types';
import { StationCard } from './StationCard';
import { Monitor, Gamepad2, Shield, Zap, Sparkles } from 'lucide-react';

interface GamingStationsProps {
  onSelectStation: (station: GamingStation) => void;
}

export const GamingStations: React.FC<GamingStationsProps> = ({ onSelectStation }) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'pc' | 'ps5' | 'vip' | 'stream'>('all');

  const filteredStations =
    filterCategory === 'all'
      ? GAMING_STATIONS
      : GAMING_STATIONS.filter((s) => s.category === filterCategory);

  const categories = [
    { id: 'all', label: 'All Setups', icon: Monitor },
    { id: 'pc', label: 'PC Battle Rigs', icon: Monitor },
    { id: 'ps5', label: 'PS5 OLED Lounge', icon: Gamepad2 },
    { id: 'vip', label: 'VIP Titan Booths', icon: Zap },
    { id: 'stream', label: 'Streamer Pods', icon: Shield },
  ];

  return (
    <section id="stations" className="py-24 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>HARDWARE SPECS & SETUPS</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            GAMING <span className="text-[#E10600] text-glow-red">STATIONS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Inspect our lineup of RTX 4080/4090 workstations, PS5 lounge setups, VIP soundproof pods, and streaming suites.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto bg-[#171717]/80 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = filterCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all ${
                  isActive
                    ? 'bg-[#E10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.5)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Stations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStations.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              onReserve={onSelectStation}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
