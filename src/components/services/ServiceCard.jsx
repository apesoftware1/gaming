import { motion } from 'motion/react';
import { Monitor, Gamepad2, Wifi, Printer } from 'lucide-react';

const getIcon = (name) => {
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

// Informational card only. No service-detail route or service endpoint exists, so the card
// carries no "explore" affordance that would imply navigation the platform cannot perform.
export const ServiceCard = ({ service, index }) => {
  const IconComponent = getIcon(service.iconName);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group bg-[#171717] rounded-2xl border border-white/10 hover:border-[#E10600] p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(225,6,0,0.25)]"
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
    </motion.div>
  );
};
