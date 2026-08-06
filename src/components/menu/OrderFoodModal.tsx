import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, CheckCircle2, Coffee, Monitor, Plus, Minus } from 'lucide-react';
import { MenuItem } from '../../types';

interface OrderFoodModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export const OrderFoodModal: React.FC<OrderFoodModalProps> = ({ item, onClose }) => {
  const [stationNumber, setStationNumber] = useState('PC-01');
  const [quantity, setQuantity] = useState(1);
  const [isOrdered, setIsOrdered] = useState(false);

  if (!item) return null;

  const numericPrice = parseInt(item.price.replace('R', ''), 10) || 30;
  const totalPrice = numericPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative w-full max-w-md bg-[#171717] rounded-2xl border border-[#E10600] shadow-[0_0_50px_rgba(225,6,0,0.5)] overflow-hidden p-6 sm:p-8"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!isOrdered ? (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover border border-white/10"
                />
                <div>
                  <span className="text-[10px] font-heading font-extrabold text-[#E10600] uppercase tracking-widest">
                    CAFÉ DESKSIDE DELIVERY
                  </span>
                  <h3 className="font-heading font-black text-lg text-white uppercase leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400">{item.price} each</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
                    DELIVER TO STATION NUMBER *
                  </label>
                  <select
                    value={stationNumber}
                    onChange={(e) => setStationNumber(e.target.value)}
                    className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:border-[#E10600] focus:outline-none"
                  >
                    <option value="PC-01">Station #01 - Pro Rig</option>
                    <option value="PC-02">Station #02 - Beast Rig</option>
                    <option value="PC-03">Station #03 - Esports Rig</option>
                    <option value="VIP-01">VIP Booth #01 - Titan</option>
                    <option value="PS5-01">Lounge #01 - PS5 Dual</option>
                    <option value="POD-01">Stream Pod #01</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
                    QUANTITY
                  </label>
                  <div className="flex items-center gap-3 bg-black/60 border border-white/10 rounded-xl p-2 w-36">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1 rounded bg-white/10 text-white hover:bg-white/20"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="flex-1 text-center font-heading font-bold text-white text-sm">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1 rounded bg-[#E10600] text-white hover:bg-red-700"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-black border border-white/10 flex items-center justify-between text-xs">
                  <span className="text-gray-400">Total Bill (Pay at desk):</span>
                  <span className="font-heading font-black text-[#E10600] text-base">
                    R{totalPrice} ZAR
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.5)] transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ORDER TO MY RIG</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-heading font-black text-2xl text-white uppercase">
                ORDER DISPATCHED!
              </h3>

              <p className="text-xs text-gray-300">
                Our café runner is delivering <span className="text-[#E10600] font-bold">{quantity}x {item.name}</span> directly to <span className="text-white font-bold">{stationNumber}</span> right now!
              </p>

              <button
                onClick={() => {
                  setIsOrdered(false);
                  onClose();
                }}
                className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white font-heading font-bold text-xs uppercase rounded-xl transition-colors"
              >
                RETURN TO MENU
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
