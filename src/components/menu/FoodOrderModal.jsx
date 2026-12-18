'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ShoppingBag, X } from 'lucide-react';
import { FoodOrderReview } from './FoodOrderReview';
import { FoodOrderConfirmation } from './FoodOrderConfirmation';

/**
 * Hosts the ordering journey. It only advances to the confirmation view once the backend
 * has actually created the order — there is no simulated success path — and the cart is
 * cleared at that point because the order now lives on the backend. The created order is
 * cleared on close so a later visit starts fresh.
 */
export const FoodOrderModal = ({ isOpen, onClose, cart, onRequireAuth }) => {
  const [createdOrder, setCreatedOrder] = useState(null);

  useEffect(() => {
    if (!isOpen) setCreatedOrder(null);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setCreatedOrder(null);
    onClose();
  };

  const handleCreated = (order) => {
    cart.clear();
    setCreatedOrder(order);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-xl bg-[#171717] rounded-3xl border border-[#E10600] shadow-[0_0_50px_rgba(225,6,0,0.5)] overflow-hidden my-8 p-6 sm:p-8"
        >
          <button
            onClick={handleClose}
            aria-label="Close"
            className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {createdOrder ? (
            <FoodOrderConfirmation order={createdOrder} onDone={handleClose} />
          ) : (
            <div className="space-y-6">
              <header className="space-y-1">
                <div className="flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
                  <ShoppingBag className="w-4 h-4" />
                  <span>CAFÉ ORDER</span>
                </div>
                <h2 className="font-heading font-black text-2xl text-white uppercase">
                  REVIEW YOUR <span className="text-[#E10600]">ORDER</span>
                </h2>
              </header>

              <FoodOrderReview
                cart={cart}
                onOrderCreated={handleCreated}
                onRequireAuth={onRequireAuth}
              />
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
