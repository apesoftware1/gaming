import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MENU_ITEMS } from '../../data/mockData';
import { MenuItem } from '../../types';
import { OrderFoodModal } from './OrderFoodModal';
import { Coffee, Flame, ShoppingBag, Sparkles } from 'lucide-react';

export const SnacksDrinksSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'drinks' | 'coffee' | 'combos' | 'food'>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Fuel' },
    { id: 'drinks', label: 'Energy Drinks' },
    { id: 'coffee', label: 'Coffee & Tea' },
    { id: 'combos', label: 'Gourmet Combos' },
    { id: 'food', label: 'Hot Snacks' },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="menu" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Coffee className="w-3.5 h-3.5 text-[#E10600]" />
            <span>DESKSIDE CAFÉ DELIVERY</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            SNACKS & <span className="text-[#E10600] text-glow-red">DRINKS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Stay hydrated and energized. Order cold energy drinks, barista espresso, or gourmet smash burger combos straight to your gaming desk.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto bg-[#171717]/80 p-2 rounded-2xl border border-white/10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group bg-[#171717] rounded-2xl border border-white/10 hover:border-[#E10600] overflow-hidden transition-all duration-300 hover:shadow-[0_15px_30px_rgba(225,6,0,0.25)] flex flex-col justify-between"
            >
              <div className="relative h-48 overflow-hidden bg-black">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-black/60" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="px-3 py-1 rounded-lg bg-black/80 font-heading font-black text-[#E10600] text-xs uppercase tracking-wider border border-white/10">
                    {item.price}
                  </span>
                  {item.badge && (
                    <span className="px-2.5 py-1 rounded bg-[#E10600] text-white font-heading font-black text-[10px] uppercase tracking-wider shadow-md">
                      {item.badge}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-heading font-black text-lg text-white uppercase tracking-wide">
                    {item.name}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedItem(item)}
                  className="w-full py-2.5 bg-white/10 hover:bg-[#E10600] text-white font-heading font-extrabold text-xs tracking-widest uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-[0_0_15px_rgba(225,6,0,0.4)]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ORDER TO DESK</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Order Modal */}
      <OrderFoodModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
};
