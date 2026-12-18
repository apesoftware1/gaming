import { ChevronLeft, ChevronRight } from 'lucide-react';

const PAGE_BUTTON_CLASSNAME =
  'px-4 py-2 rounded-xl bg-[#171717] border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] disabled:opacity-40 disabled:hover:border-white/10 font-heading font-bold text-[11px] tracking-wider uppercase transition-colors flex items-center gap-1.5';

/**
 * Server-side pagination control shared by the tournament listing and the customer's entry
 * history. Paging issues a fresh request; the page counts come from the backend's meta.
 */
export const TournamentPagination = ({ page, totalPages, onPageChange }) => (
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
    <span className="text-[11px] text-gray-400 font-heading font-bold uppercase tracking-wider">
      Page {page} of {totalPages}
    </span>
    <button
      type="button"
      onClick={() => onPageChange(page + 1)}
      disabled={page >= totalPages}
      className={PAGE_BUTTON_CLASSNAME}
    >
      <span>Next</span>
      <ChevronRight className="w-3.5 h-3.5" />
    </button>
  </div>
);
