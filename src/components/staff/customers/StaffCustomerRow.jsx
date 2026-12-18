import { customerDisplayName, describeCustomerRole } from '../../../lib/staff/customerPresentation';
import { StatusBadge } from '../StatusBadge';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

/** One customer in the administrative list. Selecting a row opens the detail panel below it. */
export const StaffCustomerRow = ({ customer, isSelected, onSelect }) => {
  const name = customerDisplayName(customer);

  return (
    <article
      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-[#171717] p-4 transition-colors ${
        isSelected ? 'border-[#E10600]' : 'border-white/10'
      }`}
    >
      <div className="min-w-0">
        <p className="truncate font-heading text-sm font-black text-white">{name}</p>
        <p className="truncate text-[11px] text-gray-400">{customer.email}</p>
      </div>

      <div className="flex items-center gap-2">
        <StatusBadge value={customer.role} label={describeCustomerRole(customer.role)} />
        <StatusBadge value={customer.status} />
        <button type="button" onClick={onSelect} className={ACTION_BUTTON_CLASSNAME}>
          {isSelected ? 'Close' : 'View'}
        </button>
      </div>
    </article>
  );
};
