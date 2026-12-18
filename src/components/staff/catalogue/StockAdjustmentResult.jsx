import { formatDateTime } from '../../../lib/format/dateTime';
import { describeStockReason, signedDelta } from '../../../lib/staff/cataloguePresentation';

/**
 * The result of one accepted adjustment, taken from the backend's own
 * `StockAdjustmentResponseDto { product, movement }`. The resulting balance is displayed exactly
 * as the backend reported it and is never computed from the delta on the client.
 */
export const StockAdjustmentResult = ({ result }) => {
  const { product, movement } = result ?? {};
  if (!product || !movement) return null;

  return (
    <div className="space-y-1 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-[11px] text-gray-200">
      <p className="font-heading font-extrabold uppercase tracking-widest text-emerald-400">
        Adjustment recorded
      </p>
      <p>
        {describeStockReason(movement.reason)} · Change {signedDelta(movement.delta)} · Stock after{' '}
        {movement.quantityAfter}
      </p>
      {movement.note && <p className="text-gray-400">Note: {movement.note}</p>}
      <p className="text-gray-400">Recorded {formatDateTime(movement.createdAt)}</p>
      <p className="text-gray-400">
        The backend reports the product's stock on hand as {product.stockQuantity}.
      </p>
    </div>
  );
};
