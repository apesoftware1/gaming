import Link from 'next/link';
import { visibleStaffNavItems } from '../../../lib/staff/staffNav';

/**
 * Explicit navigation from the dashboard into the operational sections. Only the areas the
 * signed-in role may open are offered, so the dashboard never links to a queue the backend would
 * refuse.
 */
export const StaffShortcuts = ({ role }) => {
  const items = visibleStaffNavItems(role).filter((item) => item.area !== 'dashboard');
  if (items.length === 0) return null;

  return (
    <section className="space-y-3">
      <h2 className="font-heading text-xs font-extrabold uppercase tracking-widest text-gray-400">
        Operational sections
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {items.map(({ area, name, href, icon: Icon }) => (
          <Link
            key={area}
            href={href}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#171717] p-4 transition-colors hover:border-[#E10600]"
          >
            <Icon className="h-5 w-5 shrink-0 text-[#E10600]" />
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              {name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
