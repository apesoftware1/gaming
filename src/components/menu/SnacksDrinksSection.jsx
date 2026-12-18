'use client';

import { useMemo, useState } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listProductCategories, listProducts } from '../../lib/api/catalogApi';
import { useCart } from '../../lib/order/useCart';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { MenuSectionHeader } from './MenuSectionHeader';
import { MenuCategoryFilter } from './MenuCategoryFilter';
import { MenuProductGrid } from './MenuProductGrid';
import { MenuCartBar } from './MenuCartBar';
import { FoodOrderModal } from './FoodOrderModal';

const PAGE_SIZE = 100;

/**
 * The public café menu. Browsing is open to everyone, so this section only reads the
 * live category and product endpoints; the cart lives here as state while the order
 * modal owns the authenticated submission. No fixture product is ever rendered — an
 * empty or unavailable catalogue is reported honestly.
 */
export const SnacksDrinksSection = ({ onRequireAuth }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isOrderOpen, setIsOrderOpen] = useState(false);

  const categoriesResource = useApiResource(() => listProductCategories(), []);
  const productsResource = useApiResource(
    () =>
      listProducts({
        categoryId: selectedCategory === 'all' ? undefined : selectedCategory,
        pageSize: PAGE_SIZE,
      }),
    [selectedCategory],
  );
  const cart = useCart();

  const categories = categoriesResource.data ?? [];
  const filters = useMemo(
    () => [
      { id: 'all', label: 'All' },
      ...categories.map((category) => ({ id: category.id, label: category.name })),
    ],
    [categories],
  );

  return (
    <section id="menu" className="py-24 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <MenuSectionHeader />

        {categoriesResource.status === 'loading' && (
          <SectionStateMessage tone="loading" title="Loading menu" />
        )}

        {categoriesResource.status === 'error' && (
          <SectionStateMessage
            tone="error"
            title="Menu unavailable"
            message="We could not load the food and drinks menu right now. Please try again in a moment."
            onRetry={categoriesResource.reload}
          />
        )}

        {categoriesResource.status === 'success' && (
          <div className="space-y-8">
            <MenuCategoryFilter
              categories={filters}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            <MenuProductGrid
              status={productsResource.status}
              products={productsResource.data?.data ?? []}
              onRetry={productsResource.reload}
              onAdd={cart.addProduct}
            />
          </div>
        )}
      </div>

      <MenuCartBar cart={cart} onReview={() => setIsOrderOpen(true)} />

      <FoodOrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        cart={cart}
        onRequireAuth={onRequireAuth}
      />
    </section>
  );
};
