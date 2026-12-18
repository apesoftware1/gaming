import { AlertTriangle, Loader2, PackageOpen } from 'lucide-react';

const TONES = {
  loading: { icon: Loader2, iconClassName: 'animate-spin text-[#E10600]' },
  error: { icon: AlertTriangle, iconClassName: 'text-[#E10600]' },
  empty: { icon: PackageOpen, iconClassName: 'text-gray-500' },
};

export const SectionStateMessage = ({ tone = 'empty', title, message, onRetry }) => {
  const { icon: ToneIcon, iconClassName } = TONES[tone] ?? TONES.empty;

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-14 px-6 text-center bg-[#171717]/60 rounded-2xl border border-white/10">
      <ToneIcon className={`w-8 h-8 ${iconClassName}`} />
      {title && (
        <h3 className="font-heading font-extrabold text-sm text-white uppercase tracking-widest">
          {title}
        </h3>
      )}
      {message && <p className="max-w-md text-xs sm:text-sm text-gray-400 leading-relaxed">{message}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 px-6 py-2.5 rounded-xl bg-[#171717] hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-heading font-extrabold text-xs tracking-widest uppercase transition-all"
        >
          Try again
        </button>
      )}
    </div>
  );
};
