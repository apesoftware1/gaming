import { StatusBadge } from '../StatusBadge';
import { StaffCategoryActions } from './StaffCategoryActions';

/** One category, with its activation state exactly as the backend reports it. */
export const StaffCategoryRow = ({ category, onEdit, onChanged }) => (
  <article className="space-y-3 rounded-2xl border border-white/10 bg-[#171717] p-4">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="font-heading text-sm font-black text-white">{category.name}</p>
        {category.description && (
          <p className="text-[11px] leading-relaxed text-gray-400">{category.description}</p>
        )}
      </div>
      <StatusBadge
        value={category.isActive ? 'ACTIVE' : 'INACTIVE'}
        label={category.isActive ? 'Active' : 'Inactive'}
      />
    </div>

    <StaffCategoryActions category={category} onEdit={onEdit} onChanged={onChanged} />
  </article>
);
