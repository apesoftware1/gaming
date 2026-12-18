import { formatDateTime } from '../../../lib/format/dateTime';
import { describeStockReason, signedDelta } from '../../../lib/staff/cataloguePresentation';

/** One entry in the append-only stock ledger, shown exactly as the backend recorded it. */
export const StockMovementRow = ({ movement }) => {
  const positive = Number(movement.delta) > 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#171717] px-3 py-2">
      <div className="min-w-0">
        <p className="font-heading text-[11px] font-bold text-white">
          {describeStockReason(movement.reason)}
        </p>
        {movement.note && <p className="truncate text-[10px] text-gray-400">{movement.note}</p>}
      </div>

      <div className="flex flex-wrap items-center gap-3 text-[11px]">
        <span className={positive ? 'text-emerald-400' : 'text-[#E10600]'}>
          {signedDelta(movement.delta)}
        </span>
        <span className="text-gray-400">Stock after {movement.quantityAfter}</span>
        <span className="text-gray-500">{formatDateTime(movement.createdAt)}</span>
      </div>
    </div>
  );
};
