'use client';

import { useState } from 'react';
import { StaffCategoryManager } from './StaffCategoryManager';
import { StaffProductManager } from './StaffProductManager';

const TABS = [
  { id: 'products', label: 'Products' },
  { id: 'categories', label: 'Categories' },
];

const TAB_BASE =
  'rounded-lg px-4 py-2 font-heading text-[11px] font-extrabold uppercase tracking-wider transition-colors';
const TAB_ACTIVE = 'bg-[#E10600] text-white';
const TAB_IDLE = 'border border-white/10 bg-[#171717] text-gray-300 hover:border-[#E10600] hover:text-white';

/**
 * Catalogue administration, split into the two documented resources. Categories are managed first
 * because a product must belong to an existing category.
 */
export const StaffCatalogueManager = () => {
  const [tab, setTab] = useState('products');

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`${TAB_BASE} ${tab === item.id ? TAB_ACTIVE : TAB_IDLE}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'products' ? <StaffProductManager /> : <StaffCategoryManager />}
    </div>
  );
};
