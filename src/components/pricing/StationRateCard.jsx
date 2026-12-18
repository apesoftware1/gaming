import { motion } from 'motion/react';
import { Clock } from 'lucide-react';
import { formatCurrency } from '../../lib/format/currency';
import { getStationTypePresentation } from '../stations/stationPresentation';

// Renders a price only when the backend returned a rate; otherwise it says so plainly.
// A range is shown as "from <lowest>" when a station type has more than one configured rate.
const rateText = (rates) => {
  if (rates.length === 0) return null;
  const lowest = formatCurrency(rates[0]);
  return rates.length > 1 ? `from ${lowest}` : lowest;
};

export const StationRateCard = ({ type, rates, index = 0 }) => {
  const { label, icon: Icon } = getStationTypePresentation(type);
  const price = rateText(rates);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative rounded-2xl p-7 flex flex-col justify-between bg-[#171717] border border-white/10 hover:border-white/30 transition-all duration-300"
    >
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#0A0A0A] border border-[#E10600]/30 flex items-center justify-center text-[#E10600]">
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="font-heading font-black text-xl text-white uppercase tracking-wider">
            {label}
          </h3>
        </div>

        <div className="py-2 border-y border-white/10">
          {price ? (
            <div className="flex items-baseline gap-2">
              <span className="font-heading font-black text-4xl text-white tracking-tight">
                {price}
              </span>
              <span className="text-xs text-gray-400 font-semibold uppercase">/ hour</span>
            </div>
          ) : (
            <p className="text-sm text-gray-300 flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0 text-[#E10600]" />
              Hourly rate not published yet
            </p>
          )}
        </div>
      </div>

      <a
        href="/#stations"
        className="w-full py-3.5 mt-8 rounded-xl font-heading font-black text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/10"
      >
        VIEW STATIONS
      </a>
    </motion.div>
  );
};
