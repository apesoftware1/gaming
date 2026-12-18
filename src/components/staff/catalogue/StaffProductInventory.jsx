'use client';

import { useState } from 'react';
import { isInventoryManaged, isLowStock } from '../../../lib/staff/cataloguePresentation';
import { StockAdjustmentForm } from './StockAdjustmentForm';
import { StockAdjustmentResult } from './StockAdjustmentResult';
import { StockMovementLedger } from './StockMovementLedger';

/**
 * The inventory panel for one product: the current balance as the backend reports it, the
 * adjustment form, and the append-only ledger. The balance shown is never derived from the delta —
 * it is only ever the product the backend last returned.
 */
export const StaffProductInventory = ({ product, onAdjusted }) => {
  const [reloadToken, setReloadToken] = useState(0);
  const [result, setResult] = useState(null);
  const managed = isInventoryManaged(product);

  const handleAdjusted = (data) => {
    setResult(data);
    setReloadToken((token) => token + 1);
    onAdjusted?.();
  };

  return (
    <div className="space-y-4 border-t border-white/10 pt-4">
      <div>
        <h4 className="font-heading text-xs font-extrabold uppercase tracking-widest text-white">
          Inventory
        </h4>
        {managed ? (
          <p className="text-[11px] text-gray-400">
            Stock on hand reported by the backend: {product.stockQuantity}
            {isLowStock(product) ? ' · low' : ''}.
          </p>
        ) : (
          <p className="text-[11px] text-gray-400">
            This product does not track inventory, so an adjustment is refused with
            INVENTORY_NOT_MANAGED.
          </p>
        )}
      </div>

      {result && <StockAdjustmentResult result={result} />}

      <StockAdjustmentForm productId={product.id} onAdjusted={handleAdjusted} />

      <StockMovementLedger productId={product.id} reloadToken={reloadToken} />
    </div>
  );
};
