import { ArrowRight } from 'lucide-react';

const LABEL_CLASS = 'text-xs font-heading font-extrabold text-gray-300 uppercase tracking-wider block';
const SELECT_CLASS =
  'w-full bg-[#171717] border border-white/15 rounded-xl px-4 py-3 text-white font-heading text-xs sm:text-sm font-bold focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] focus:outline-none transition-all cursor-pointer shadow-inner appearance-none disabled:opacity-60 disabled:cursor-not-allowed';

/**
 * Quick setup picker. It deliberately offers only a station type: session length and
 * start time depend on the chosen station's own booking window and live availability,
 * so they are selected in the booking form instead of being guessed here.
 */
export const BookingSelector = ({
  categories,
  isLoadingCategories,
  selectedStationType,
  onSelectStationType,
  onReserve,
}) => {
  const hasCategories = categories.length > 0;

  return (
    <div className="lg:w-8/12 bg-black/70 p-5 sm:p-6 rounded-2xl border border-white/10 shadow-inner">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
        {/* 1. Station Type Selector */}
        <div className="md:col-span-7 space-y-2">
          <label className={LABEL_CLASS}>SELECT SETUP</label>
          <div className="relative">
            <select
              value={selectedStationType ?? ''}
              onChange={(event) => onSelectStationType(event.target.value)}
              disabled={!hasCategories}
              className={SELECT_CLASS}
            >
              {!hasCategories && (
                <option value="" className="bg-[#171717] text-white">
                  {isLoadingCategories ? 'Loading setups…' : 'Setups unavailable'}
                </option>
              )}
              {categories.map((category) => (
                <option key={category.id} value={category.id} className="bg-[#171717] text-white">
                  {category.label}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
          <p className="text-[10px] text-gray-500 leading-relaxed">
            Date, start time and session length are chosen next, from live availability.
          </p>
        </div>

        {/* 2. Pricing note & Reserve Button. The station rate is not exposed by the API
            (hourlyRateMinor is null), so no price estimate is shown or calculated. */}
        <div className="md:col-span-5 space-y-2 flex flex-col justify-end">
          <div className="px-1">
            <span className="block text-gray-400 font-heading font-bold text-[10px] uppercase tracking-wider">
              PRICING
            </span>
            <span className="block text-white font-heading font-bold text-xs">
              Confirmed at booking
            </span>
          </div>
          <button
            type="button"
            onClick={() => onReserve(selectedStationType ?? undefined)}
            className="w-full py-3 px-4 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.5)] hover:shadow-[0_0_30px_rgba(225,6,0,0.8)] transition-all flex items-center justify-center gap-2 group whitespace-nowrap"
          >
            <span>RESERVE NOW</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
