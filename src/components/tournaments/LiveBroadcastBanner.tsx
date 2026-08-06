import React, { useState } from 'react';
import { Tv, Radio, Users, MessageSquare, Volume2, VolumeX, Flame } from 'lucide-react';

export const LiveBroadcastBanner: React.FC = () => {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="relative bg-[#171717] rounded-3xl border-2 border-[#E10600]/60 shadow-[0_0_40px_rgba(225,6,0,0.3)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Stream / Video Area */}
        <div className="lg:col-span-8 relative min-h-[280px] sm:min-h-[360px] bg-black overflow-hidden flex flex-col justify-between p-6">
          {/* Simulated Gameplay Background Image */}
          <img
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
            alt="Live Stream Gameplay"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/80" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#E10600] text-white font-heading font-black text-xs uppercase tracking-widest flex items-center gap-1.5 shadow-lg animate-pulse">
                <Radio className="w-4 h-4" /> LIVE BROADCAST
              </span>
              <span className="px-3 py-1 rounded-full bg-black/80 border border-white/20 text-gray-300 font-heading font-bold text-xs uppercase flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-emerald-400" /> 1,482 SPECTATORS
              </span>
            </div>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-xl bg-black/70 hover:bg-black text-white border border-white/20 transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-gray-400" /> : <Volume2 className="w-4 h-4 text-[#E10600]" />}
            </button>
          </div>

          {/* Center Score Overlay */}
          <div className="relative z-10 my-auto text-center py-6">
            <span className="text-xs font-heading font-black text-yellow-400 tracking-widest uppercase block mb-1">
              SEMIFINAL MATCH #1 • MAP 3 (HAVEN)
            </span>
            <div className="flex items-center justify-center gap-4 sm:gap-8">
              <div className="text-center">
                <h4 className="font-heading font-black text-xl sm:text-3xl text-white">APEX PREDATORS</h4>
                <span className="text-[#E10600] font-heading font-black text-3xl sm:text-5xl">12</span>
              </div>
              <span className="font-heading font-black text-2xl text-gray-500">VS</span>
              <div className="text-center">
                <h4 className="font-heading font-black text-xl sm:text-3xl text-white">CYBER VALKYRIES</h4>
                <span className="text-[#E10600] font-heading font-black text-3xl sm:text-5xl">11</span>
              </div>
            </div>
          </div>

          {/* Bottom Shoutcaster Info */}
          <div className="relative z-10 flex items-center justify-between text-xs text-gray-300 border-t border-white/10 pt-3">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-yellow-400" />
              <span className="font-heading font-bold uppercase">Shoutcaster: Caster_Zack & PixelPro</span>
            </div>
            <span className="font-heading text-gray-400 text-[11px] hidden sm:inline">
              10Gbps LAN • 0ms Lag
            </span>
          </div>
        </div>

        {/* Live Chat & Stream Feed Sidebar */}
        <div className="lg:col-span-4 bg-black/90 p-5 border-t lg:border-t-0 lg:border-l border-white/10 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 font-heading font-black text-xs text-white uppercase tracking-wider">
              <MessageSquare className="w-4 h-4 text-[#E10600]" />
              <span>LIVE LAN CHAT</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[220px] text-xs font-medium pr-1 text-gray-300">
            <p>
              <span className="font-heading font-bold text-yellow-400">@NexusShoutcaster:</span> WHAT A CLUTCH BY VIPERX! 1v3 Defuse!
            </p>
            <p>
              <span className="font-heading font-bold text-[#E10600]">@GamerZA:</span> Apex Predators taking it to map 3!
            </p>
            <p>
              <span className="font-heading font-bold text-blue-400">@Krypton_CS:</span> That 240Hz refresh rate is insane on stream
            </p>
            <p>
              <span className="font-heading font-bold text-emerald-400">@Nyx_Fan:</span> Valkyries force overtime please!!
            </p>
            <p>
              <span className="font-heading font-bold text-purple-400">@Spectator_01:</span> Grand Finals start at 21:00 GMT+2!
            </p>
          </div>

          <div className="pt-2">
            <a
              href="https://twitch.tv"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 bg-[#9146FF] hover:bg-[#772ce8] text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Tv className="w-4 h-4" />
              <span>WATCH ON TWITCH LIVE</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
