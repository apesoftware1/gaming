import { motion } from 'motion/react';
import { Maximize2 } from 'lucide-react';

export const GalleryGrid = ({ items, onSelectItem }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {items.map((item, index) => (
      <motion.div
        key={item.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.08 }}
        onClick={() => onSelectItem(index)}
        className="group relative h-72 rounded-2xl overflow-hidden bg-black border border-white/10 hover:border-[#E10600] cursor-pointer shadow-lg hover:shadow-[0_15px_30px_rgba(225,6,0,0.3)] transition-all duration-300"
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
        />

        {/* Hover Dark Overlay & Caption */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

        <div className="absolute inset-0 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-1 rounded bg-[#E10600] text-white font-heading font-black text-[10px] uppercase tracking-wider">
              {item.category}
            </span>
            <div className="w-8 h-8 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
              <Maximize2 className="w-4 h-4 text-[#E10600]" />
            </div>
          </div>

          <div className="space-y-1 transform group-hover:translate-y-0 translate-y-2 transition-transform">
            <h3 className="font-heading font-black text-lg text-white uppercase tracking-wide">
              {item.title}
            </h3>
            <p className="text-gray-300 text-xs line-clamp-2">
              {item.caption}
            </p>
          </div>
        </div>
      </motion.div>
    ))}
  </div>
);
