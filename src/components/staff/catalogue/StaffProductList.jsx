import { categoryName } from '../../../lib/staff/cataloguePresentation';
import { StaffPagination } from '../StaffPagination';
import { StaffProductRow } from './StaffProductRow';
import { StaffProductDetail } from './StaffProductDetail';

/**
 * The product rows, their paging and the selected product's detail panel. Each row's category name
 * is resolved from the categories already loaded by the manager rather than refetched per product.
 */
export const StaffProductList = ({
  rows,
  meta,
  page,
  categories,
  selected,
  onSelect,
  onPageChange,
  onEdit,
  onChanged,
  onClose,
}) => (
  <>
    <div className="space-y-3">
      {rows.map((product) => (
        <StaffProductRow
          key={product.id}
          product={product}
          category={categoryName(product.categoryId, categories)}
          isSelected={product.id === selected?.id}
          onSelect={() => onSelect(product.id)}
        />
      ))}
    </div>

    <StaffPagination page={meta.page ?? page} totalPages={meta.totalPages} onPageChange={onPageChange} />

    {selected && (
      <StaffProductDetail
        product={selected}
        category={categoryName(selected.categoryId, categories)}
        onEdit={onEdit}
        onChanged={onChanged}
        onClose={onClose}
      />
    )}
  </>
);
