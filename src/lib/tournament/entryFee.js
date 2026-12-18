import { formatCurrency } from '../format/currency';

/**
 * The backend owns the fee and reports it in integer minor units, where `0` means the
 * tournament is free and an entry is confirmed immediately. Nothing here is inferred from
 * a price the client chose, because the client never chooses one.
 */
export const isFreeEntry = (entryFeeMinor) => !Number(entryFeeMinor);

export const describeEntryFee = (entryFeeMinor, currency = 'ZAR') => {
  if (isFreeEntry(entryFeeMinor)) return 'Free entry';
  return formatCurrency(entryFeeMinor, currency) ?? 'Fee confirmed by the venue';
};
