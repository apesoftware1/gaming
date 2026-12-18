import { formatCurrency } from '../../../lib/format/currency';
import {
  describeProductStatus,
  describeAvailability,
  isInventoryManaged,
  isLowStock,
  isPubliclyListed,
} from '../../../lib/staff/cataloguePresentation';
import { StatusBadge } from '../StatusBadge';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

/**
 * One product with its category, price, currency, publication, availability and inventory state,
 * exactly as the backend reports them. Selecting it opens the detail panel below.
 */
export const StaffProductRow = ({ product, category, isSelected, onSelect }) => {
  const price = formatCurrency(product.priceMinor, product.currency);

  return (
    <article
      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-[#171717] p-4 transition-colors ${
        isSelected ? 'border-[#E10600]' : 'border-white/10'
      }`}
    >
      <div className="min-w-0">
        <p className="truncate font-heading text-sm font-black text-white">{product.name}</p>
        <p className="truncate text-[11px] text-gray-400">{category}</p>
        <p className="text-[11px] text-gray-300">
          {price ?? '—'} · {product.currency}
        </p>
        {isInventoryManaged(product) ? (
          <p className="text-[11px] text-gray-400">
            Stock {product.stockQuantity}
            {isLowStock(product) ? ' · Low' : ''}
          </p>
        ) : (
          <p className="text-[11px] text-gray-500">Inventory not tracked</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge value={product.status} label={describeProductStatus(product.status)} />
        <StatusBadge value={product.availability} label={describeAvailability(product.availability)} />
        {isPubliclyListed(product) && <StatusBadge value="LISTED" tone="positive" label="On menu" />}
        <button type="button" onClick={onSelect} className={ACTION_BUTTON_CLASSNAME}>
          {isSelected ? 'Close' : 'View'}
        </button>
      </div>
    </article>
  );
};
