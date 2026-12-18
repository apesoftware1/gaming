'use client';

import { useCallback, useMemo, useState } from 'react';

const MIN_QUANTITY = 1;
const MAX_QUANTITY = 99;

const clampQuantity = (quantity) =>
  Math.max(MIN_QUANTITY, Math.min(MAX_QUANTITY, Math.trunc(Number(quantity) || 0)));

/**
 * Cart state, kept entirely out of the presentation components so the menu grid and the
 * order modal only ever call these intentions. Adding the same product twice merges the
 * quantities instead of creating a second line, which is what keeps the submitted
 * `items` array free of duplicates. The subtotal is a display estimate only — the
 * backend prices the order at creation and is authoritative — so it is exposed
 * separately and never becomes part of the submitted payload.
 */
export const useCart = () => {
  const [items, setItems] = useState([]);

  const addProduct = useCallback((product) => {
    setItems((current) => {
      const existing = current.find((item) => item.productId === product.id);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: clampQuantity(item.quantity + 1) }
            : item,
        );
      }
      return [
        ...current,
        {
          productId: product.id,
          name: product.name,
          priceMinor: product.priceMinor,
          currency: product.currency,
          quantity: 1,
        },
      ];
    });
  }, []);

  const changeQuantity = useCallback((productId, delta) => {
    setItems((current) =>
      current.map((item) =>
        item.productId === productId
          ? { ...item, quantity: clampQuantity(item.quantity + delta) }
          : item,
      ),
    );
  }, []);

  const removeItem = useCallback((productId) => {
    setItems((current) => current.filter((item) => item.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const sameCurrency = items.every((item) => item.currency === items[0]?.currency);
    const subtotalMinor = sameCurrency
      ? items.reduce((sum, item) => sum + item.priceMinor * item.quantity, 0)
      : null;
    return { itemCount, subtotalMinor, currency: items[0]?.currency ?? null };
  }, [items]);

  return { items, addProduct, changeQuantity, removeItem, clear, ...totals };
};
