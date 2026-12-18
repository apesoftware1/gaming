'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listCategories, listProducts } from '../../../lib/api/staffApi';
import { StaffListStates } from '../StaffListStates';
import { PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';
import { StaffProductFilters } from './StaffProductFilters';
import { StaffProductForm } from './StaffProductForm';
import { StaffProductList } from './StaffProductList';

const PAGE_SIZE = 10;
const EMPTY_FILTERS = { categoryId: '', search: '', status: '', availability: '' };
const STATES = {
  loading: 'Loading products',
  unavailable: 'Products unavailable',
  fallback: 'The product list could not be loaded.',
  emptyTitle: 'No products',
  emptyMessage: 'No products match the current filters. Create one to build the menu.',
};

/**
 * Product administration. Categories are read once for the filter, the form's category picker and
 * the row labels. The product list is server-filtered and server-paged; the selected product's
 * detail (with its catalogue and inventory actions) is shown below it.
 */
export const StaffProductManager = () => {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [formTarget, setFormTarget] = useState(undefined);
  const [selectedId, setSelectedId] = useState(null);

  const categories = useApiResource(() => listCategories({ pageSize: 100 }), []);
  const products = useApiResource(
    () =>
      listProducts({
        page,
        pageSize: PAGE_SIZE,
        categoryId: filters.categoryId || undefined,
        search: filters.search || undefined,
        status: filters.status || undefined,
        availability: filters.availability || undefined,
      }),
    [page, filters.categoryId, filters.search, filters.status, filters.availability],
  );

  const categoryList = Array.isArray(categories.data?.data) ? categories.data.data : [];
  const rows = Array.isArray(products.data?.data) ? products.data.data : [];
  const meta = products.data?.meta ?? {};
  const selected = rows.find((item) => item.id === selectedId) ?? null;

  const handleFilterChange = (changes) => {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  };

  const handleSaved = () => {
    setFormTarget(undefined);
    products.reload();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <StaffProductFilters {...filters} categories={categoryList} onChange={handleFilterChange} />
        <button type="button" onClick={() => setFormTarget(null)} className={`${PRIMARY_BUTTON_CLASSNAME} flex items-center gap-2`}>
          <Plus className="h-3.5 w-3.5" />
          New product
        </button>
      </div>

      {formTarget !== undefined && (
        <StaffProductForm product={formTarget} categories={categoryList} onSaved={handleSaved} onCancel={() => setFormTarget(undefined)} />
      )}

      <StaffListStates status={products.status} error={products.error} onRetry={products.reload} count={rows.length} labels={STATES} />

      {products.status === 'success' && rows.length > 0 && (
        <StaffProductList
          rows={rows}
          meta={meta}
          page={page}
          categories={categoryList}
          selected={selected}
          onSelect={(id) => setSelectedId((current) => (current === id ? null : id))}
          onPageChange={setPage}
          onEdit={setFormTarget}
          onChanged={products.reload}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
};
