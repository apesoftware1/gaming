import { motion } from 'motion/react';
import { Wifi, Cpu, ShieldCheck, Coffee } from 'lucide-react';

const FEATURE_PILLARS = [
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

export const FeaturePillarGrid = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {FEATURE_PILLARS.map((pillar, index) => {
      const Icon = pillar.icon;
      return (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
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
);
