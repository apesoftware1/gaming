'use client';

import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';

/**
 * Two-step confirmation for a consequential write. When `requireReason` is set, the confirming
 * button stays disabled until a reason is typed, because the backend refuses a cancellation
 * without one. The action itself is performed by the caller, which owns the request and its
 * result: `onConfirm` returns a promise and the box only closes when it does not resolve to
 * `false`, so a refused operation leaves the confirmation open with its error visible.
 */
export const ConfirmAction = ({
  label,
  description,
  confirmLabel = 'Confirm',
  requireReason = false,
  reasonPlaceholder = 'Reason',
  isBusy = false,
  error,
  onOpen,
  onConfirm,
  triggerClassName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [reason, setReason] = useState('');

  const open = () => {
    onOpen?.();
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    setReason('');
  };

  if (!isOpen) {
    return (
      <button type="button" onClick={open} className={triggerClassName}>
        {label}
      </button>
    );
  }

  const canConfirm = !requireReason || reason.trim().length > 0;

  const handleConfirm = async () => {
    const shouldClose = await onConfirm(reason.trim());
    if (shouldClose !== false) close();
  };

  return (
    <div className="space-y-2 rounded-xl border border-[#E10600]/40 bg-black/40 p-3">
      <p className="flex items-start gap-2 text-[11px] leading-relaxed text-gray-300">
        <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E10600]" />
        <span>{description ?? label}</span>
      </p>

      {requireReason && (
        <input
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder={reasonPlaceholder}
          className="w-full rounded-lg border border-white/10 bg-[#0A0A0A] px-3 py-2 text-xs text-white outline-none focus:border-[#E10600]"
        />
      )}

      {error && <p className="text-[11px] text-[#E10600]">{error}</p>}

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={!canConfirm || isBusy}
          onClick={handleConfirm}
          className="rounded-lg bg-[#E10600] px-3 py-2 font-heading text-[11px] font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-red-700 disabled:opacity-40"
        >
          {isBusy ? 'Working…' : confirmLabel}
        </button>
        <button
          type="button"
          disabled={isBusy}
          onClick={close}
          className="rounded-lg border border-white/10 px-3 py-2 font-heading text-[11px] font-extrabold uppercase tracking-wider text-gray-300 transition-colors hover:text-white disabled:opacity-40"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
