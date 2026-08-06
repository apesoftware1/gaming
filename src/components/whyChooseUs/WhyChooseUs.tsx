import React from 'react';
import { motion } from 'motion/react';
import { Wifi, Cpu, ShieldCheck, Coffee, Trophy, Clock, Users, Flame } from 'lucide-react';
import { StatCounter } from '../ui/StatCounter';
import { STATS } from '../../data/mockData';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Wifi,
      title: '10Gbps Symmetrical Fiber',
      desc: 'Dedicated enterprise fiber pipeline ensuring single-digit ping on competitive servers with zero packet loss.',
      highlight: '< 5ms Ping',
    },
    {
      icon: Cpu,
      title: 'RTX 4090 Flagship Rigs',
      desc: 'Powered by Intel i9-14900KS and NVIDIA RTX 4090 GPUs paired with 240Hz 0.5ms esports displays.',
      highlight: '240Hz FPS',
    },
    {
      icon: ShieldCheck,
      title: 'Pro Ergonomics & Audio',
      desc: 'Secretlab TITAN Evo 2024 chairs, soundproof streaming pods, mechanical keyboards, and noise-canceling headsets.',
      highlight: 'Comfort First',
    },
    {
      icon: Coffee,
      title: 'Deskside Gourmet Cafe',
      desc: 'Order smash burgers, artisan coffee, energy slushies, and hot pizzas directly to your station while playing.',
      highlight: 'In-Game Food App',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Subtle Grid & Lighting */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-[#E10600]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Flame className="w-3.5 h-3.5 text-[#E10600]" />
            <span>THE NEXT-GEN ARENA</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            WHY GAMERS <span className="text-[#E10600] text-glow-red">CHOOSE US</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Built by esports competitors for gamers, creators, and LAN enthusiasts. We deliver uncompromised high performance in every corner.
          </p>
        </div>

        {/* Statistics Counters Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-[#171717]/80 p-8 rounded-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md">
          {STATS.map((stat, idx) => (
            <StatCounter
              key={idx}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>

        {/* Feature Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-[#171717] p-7 rounded-2xl border border-white/10 hover:border-[#E10600] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(225,6,0,0.25)] flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-[#0A0A0A] border border-[#E10600]/40 flex items-center justify-center text-[#E10600] group-hover:bg-[#E10600] group-hover:text-white group-hover:shadow-[0_0_15px_#E10600] transition-all">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="inline-block text-[10px] font-heading font-extrabold text-[#E10600] tracking-widest uppercase bg-[#E10600]/10 px-2.5 py-1 rounded-md">
                    {pillar.highlight}
                  </span>

                  <h3 className="font-heading font-black text-xl text-white uppercase tracking-wide">
                    {pillar.title}
                  </h3>

                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
