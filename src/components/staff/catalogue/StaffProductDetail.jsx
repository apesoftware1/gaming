import { X } from 'lucide-react';
import { formatCurrency } from '../../../lib/format/currency';
import { formatDateTime } from '../../../lib/format/dateTime';
import {
  describeProductStatus,
  describeAvailability,
  isInventoryManaged,
  isLowStock,
  isPubliclyListed,
} from '../../../lib/staff/cataloguePresentation';
import { StatusBadge } from '../StatusBadge';
import { StaffProductActions } from './StaffProductActions';
import { StaffProductInventory } from './StaffProductInventory';

const Row = ({ label, value }) => (
  <div className="flex items-baseline justify-between gap-3">
    <dt className="text-gray-400">{label}</dt>
    <dd className="font-heading font-bold text-white">{value ?? '—'}</dd>
  </div>
);

/**
 * Read-only detail for one product, plus its publication/availability actions and its inventory
 * panel. `lowStock` and `publiclyListed` are the backend's own computed flags and are shown, not
 * recalculated. A successful action re-reads the list this product came from.
 */
export const StaffProductDetail = ({ product, category, onEdit, onChanged, onClose }) => {
  const managed = isInventoryManaged(product);

  return (
    <section className="space-y-4 rounded-2xl border border-[#E10600]/40 bg-[#171717] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-sm font-black text-white">{product.name}</p>
          <p className="text-[11px] text-gray-400">{category}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product detail"
          className="rounded-lg border border-white/10 p-2 text-gray-400 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge value={product.status} label={describeProductStatus(product.status)} />
        <StatusBadge value={product.availability} label={describeAvailability(product.availability)} />
        {isPubliclyListed(product) && <StatusBadge value="LISTED" tone="positive" label="On menu" />}
      </div>

      <dl className="grid grid-cols-1 gap-x-8 gap-y-1 text-[11px] sm:grid-cols-2">
        <Row label="Price" value={formatCurrency(product.priceMinor, product.currency)} />
        <Row label="Currency" value={product.currency} />
        <Row label="Inventory tracked" value={managed ? 'Yes' : 'No'} />
        <Row label="Stock on hand" value={managed ? product.stockQuantity : 'Not tracked'} />
        <Row
          label="Low-stock threshold"
          value={managed ? (product.lowStockThreshold ?? 'None configured') : 'Not tracked'}
        />
        <Row label="Low stock" value={managed ? (isLowStock(product) ? 'Yes' : 'No') : 'Not tracked'} />
        <Row label="Created" value={formatDateTime(product.createdAt)} />
        <Row label="Last updated" value={formatDateTime(product.updatedAt)} />
      </dl>

      <StaffProductActions product={product} onEdit={onEdit} onChanged={onChanged} />
      <StaffProductInventory product={product} onAdjusted={onChanged} />
    </section>
  );
};
