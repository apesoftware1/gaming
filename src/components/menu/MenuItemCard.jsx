import { motion } from 'motion/react';
import { Plus, UtensilsCrossed } from 'lucide-react';
import { formatCurrency } from '../../lib/format/currency';

const ProductImage = ({ product }) =>
  product.imageUrl ? (
    <img
      src={product.imageUrl}
      alt={product.name}
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
    />
  ) : (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-white/25">
      <UtensilsCrossed className="w-9 h-9" />
      <span className="font-heading text-[10px] tracking-widest uppercase">Game Arena Café</span>
    </div>
  );

/**
 * One live product from the public menu. The price is the backend's own integer minor
 * units formatted for display, and a product without an image gets a consistent
 * placeholder rather than a fabricated or borrowed photo. No stock is claimed because
 * the public product payload carries none.
 */
export const MenuItemCard = ({ product, index, onAdd }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.06 }}
    className="group bg-[#171717] rounded-2xl border border-white/10 hover:border-[#E10600] overflow-hidden transition-all duration-300 hover:shadow-[0_15px_30px_rgba(225,6,0,0.25)] flex flex-col justify-between"
  >
    <div className="relative h-44 overflow-hidden bg-black">
      <ProductImage product={product} />
      <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-black/50" />

      <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-black/80 font-heading font-black text-[#E10600] text-xs uppercase tracking-wider border border-white/10">
        {formatCurrency(product.priceMinor, product.currency)}
      </span>
    </div>

    <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
      <div className="space-y-1.5">
        <h3 className="font-heading font-black text-base text-white uppercase tracking-wide">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-gray-400 text-xs leading-relaxed">{product.description}</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onAdd(product)}
        className="w-full py-2.5 bg-white/10 hover:bg-[#E10600] text-white font-heading font-extrabold text-xs tracking-widest uppercase rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
      >
        <Plus className="w-4 h-4" />
        <span>ADD TO CART</span>
      </button>
    </div>
  </motion.div>
);
