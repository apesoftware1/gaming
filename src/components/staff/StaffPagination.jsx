import { ChevronLeft, ChevronRight } from 'lucide-react';

const PAGE_BUTTON_CLASSNAME =
  'px-4 py-2 rounded-xl bg-[#171717] border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] disabled:opacity-40 disabled:hover:border-white/10 font-heading font-bold text-[11px] tracking-wider uppercase transition-colors flex items-center gap-1.5';

/** Server-driven paging for a staff list. Renders nothing when there is only one page. */
export const StaffPagination = ({ page, totalPages, onPageChange }) => {
  const pages = Number(totalPages) || 1;
  if (pages <= 1) return null;

  return (
    <div className="flex items-center justify-between gap-3 pt-2">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className={PAGE_BUTTON_CLASSNAME}
      >
        <ChevronLeft className="w-3.5 h-3.5" />
        <span>Previous</span>
      </button>
      <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-gray-400">
        Page {page} of {pages}
      </span>
      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= pages}
        className={PAGE_BUTTON_CLASSNAME}
      >
        <span>Next</span>
        <ChevronRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
