'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { visibleStaffNavItems } from '../../lib/staff/staffNav';

/**
 * Staff navigation. Only the areas the signed-in role is permitted to access are listed, so an
 * ADMIN is never offered a STAFF-only queue, and this navigation is never rendered to a customer
 * because the portal gate rejects them before reaching it.
 */
export const StaffNav = ({ role }) => {
  const pathname = usePathname();
  const items = visibleStaffNavItems(role);

  return (
    <nav aria-label="Staff operations" className="mb-8 lg:sticky lg:top-28 lg:mb-0">
      <p className="mb-3 font-heading text-[10px] font-extrabold uppercase tracking-widest text-gray-500">
        Operations
      </p>
      <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map(({ area, name, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <li key={area} className="shrink-0">
              <Link
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-2 whitespace-nowrap rounded-xl border px-3 py-2.5 font-heading text-xs font-bold uppercase tracking-wider transition-colors ${
                  isActive
                    ? 'border-[#E10600] bg-[#E10600]/10 text-white'
                    : 'border-white/10 bg-[#171717] text-gray-300 hover:border-[#E10600] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 text-[#E10600]" />
                <span>{name}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
