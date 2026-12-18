import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

const APPEARANCE_BY_VARIANT = {
  success: {
    StatusIcon: CheckCircle2,
    iconClassName: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    statusLabelClassName: 'text-emerald-400',
    iconAnimationClassName: '',
  },
  failed: {
    StatusIcon: XCircle,
    iconClassName: 'bg-[#E10600]/20 text-[#E10600] border-[#E10600]/40',
    statusLabelClassName: 'text-[#E10600]',
    iconAnimationClassName: '',
  },
  pending: {
    StatusIcon: Loader2,
    iconClassName: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
    statusLabelClassName: 'text-yellow-400',
    iconAnimationClassName: 'animate-spin',
  },
};

export const PaymentResultCard = ({ variant, statusLabel, heading, message, reference, children }) => {
  const { StatusIcon, iconClassName, statusLabelClassName, iconAnimationClassName } =
    APPEARANCE_BY_VARIANT[variant];

  return (
    <div className="text-center space-y-6">
      <div
        className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center border ${iconClassName}`}
      >
        <StatusIcon className={`w-12 h-12 ${iconAnimationClassName}`} />
      </div>

      <div className="space-y-2">
        <span
          className={`text-xs font-heading font-extrabold tracking-widest uppercase ${statusLabelClassName}`}
        >
          {statusLabel}
        </span>
        <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase">
          {heading}
        </h1>
        <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">{message}</p>
      </div>

      {reference && (
        <div className="p-4 rounded-2xl bg-black border border-white/10 max-w-md mx-auto flex justify-between items-center gap-4">
          <span className="text-xs text-gray-400">PAYMENT REFERENCE:</span>
          <span className="font-mono text-xs text-yellow-400 break-all">{reference}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        {children}
      </div>
    </div>
  );
};
