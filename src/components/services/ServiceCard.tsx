import React from 'react';
import { motion } from 'motion/react';
import { Monitor, Gamepad2, Wifi, Printer, ArrowUpRight } from 'lucide-react';
import { ServiceItem } from '../../types';

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  onSelectService?: (service: ServiceItem) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, index, onSelectService }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Monitor':
        return Monitor;
      case 'Gamepad2':
        return Gamepad2;
      case 'Wifi':
        return Wifi;
      case 'Printer':
        return Printer;
      default:
        return Monitor;
    }
  };

  const IconComponent = getIcon(service.iconName);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group bg-[#171717] rounded-2xl border border-white/10 hover:border-[#E10600] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(225,6,0,0.25)] flex flex-col justify-between"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-xl bg-[#0A0A0A] border border-[#E10600]/30 flex items-center justify-center text-[#E10600] group-hover:bg-[#E10600] group-hover:text-white transition-all">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-heading font-extrabold text-[#E10600] tracking-widest uppercase bg-[#E10600]/10 px-2.5 py-1 rounded-md">
            {service.highlight}
          </span>
        </div>

        <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
          {service.title}
        </h3>

        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="pt-6 border-t border-white/5 flex items-center justify-between">
        <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider group-hover:text-white transition-colors">
          Explore Service
        </span>
        <div className="w-8 h-8 rounded-lg bg-black border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-[#E10600] group-hover:border-[#E10600] transition-all">
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};
