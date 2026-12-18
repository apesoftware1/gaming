import { SectionStateMessage } from '../ui/SectionStateMessage';
import { MenuItemCard } from './MenuItemCard';

const GRID_CLASSNAME = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6';

/**
 * The live product grid. Loading, error and empty states are all rendered here so the
 * menu section only has to route status and data — the grid never falls back to fixture
 * products, and an empty category is reported honestly rather than padded with mock
 * items.
 */
export const MenuProductGrid = ({ status, products, onRetry, onAdd }) => {
  if (status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading menu" />;
  }

  if (status === 'error') {
    return (
      <SectionStateMessage
        tone="error"
        title="Menu unavailable"
        message="We could not load the live product menu right now. Please try again in a moment."
        onRetry={onRetry}
      />
    );
  }

  if (products.length === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="Nothing in this category"
        message="No products are listed in this category yet. Try another category or ask at the counter."
      />
    );
  }

  return (
    <div className={GRID_CLASSNAME}>
      {products.map((product, index) => (
        <MenuItemCard key={product.id} product={product} index={index} onAdd={onAdd} />
      ))}
    </div>
  );
};
