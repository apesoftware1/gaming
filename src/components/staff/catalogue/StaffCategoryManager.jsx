'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listCategories } from '../../../lib/api/staffApi';
import { StaffListStates } from '../StaffListStates';
import { StaffPagination } from '../StaffPagination';
import { PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';
import { StaffCategoryFilters } from './StaffCategoryFilters';
import { StaffCategoryRow } from './StaffCategoryRow';
import { StaffCategoryForm } from './StaffCategoryForm';

const PAGE_SIZE = 20;
const EMPTY_FILTERS = { search: '', isActive: '' };
const STATES = {
  loading: 'Loading categories',
  unavailable: 'Categories unavailable',
  fallback: 'The category list could not be loaded.',
  emptyTitle: 'No categories',
  emptyMessage: 'No categories match the current filters. Create one before adding products to it.',
};

/** Category administration: a server-filtered, server-paged list. `formTarget` is `undefined` when
 * closed, `null` when creating and a category when editing. Every write re-reads the backend list. */
export const StaffCategoryManager = () => {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [formTarget, setFormTarget] = useState(undefined);

  const categories = useApiResource(
    () =>
      listCategories({
        page,
        pageSize: PAGE_SIZE,
        search: filters.search || undefined,
        isActive: filters.isActive === '' ? undefined : filters.isActive === 'true',
      }),
    [page, filters.search, filters.isActive],
  );

  const handleFilterChange = (changes) => {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  };

  const handleSaved = () => {
    setFormTarget(undefined);
    categories.reload();
  };

  const rows = Array.isArray(categories.data?.data) ? categories.data.data : [];
  const meta = categories.data?.meta ?? {};

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <StaffCategoryFilters {...filters} onChange={handleFilterChange} />
        <button type="button" onClick={() => setFormTarget(null)} className={`${PRIMARY_BUTTON_CLASSNAME} flex items-center gap-2`}>
          <Plus className="h-3.5 w-3.5" />
          New category
        </button>
      </div>

      {formTarget !== undefined && (
        <StaffCategoryForm category={formTarget} onSaved={handleSaved} onCancel={() => setFormTarget(undefined)} />
      )}

      <StaffListStates
        status={categories.status}
        error={categories.error}
        onRetry={categories.reload}
        count={rows.length}
        labels={STATES}
      />

      {categories.status === 'success' && rows.length > 0 && (
        <div className="space-y-3">
          {rows.map((category) => (
            <StaffCategoryRow key={category.id} category={category} onEdit={setFormTarget} onChanged={categories.reload} />
          ))}
        </div>
      )}

      {categories.status === 'success' && (
        <StaffPagination page={meta.page ?? page} totalPages={meta.totalPages} onPageChange={setPage} />
      )}
    </div>
  );
};
