import Link from 'next/link';
import { Bell, Receipt, Ticket, Trophy } from 'lucide-react';

const LINKS = [
  {
    name: 'Notifications',
    href: '/account/notifications',
    icon: Bell,
    description: 'Everything the venue has told you, newest first.',
  },
  { name: 'My bookings', href: '/bookings', icon: Ticket, description: 'Your station reservations.' },
  { name: 'My orders', href: '/orders', icon: Receipt, description: 'Your food and drink orders.' },
  {
    name: 'My tournaments',
    href: '/my-tournaments',
    icon: Trophy,
    description: 'Your competition entries.',
  },
];

/**
 * The account area links out to the existing history pages rather than re-implementing them.
 * Each destination already renders its own paginated, account-scoped history.
 */
export const AccountLinks = () => (
  <section className="space-y-3">
    <h2 className="font-heading font-extrabold text-sm text-white uppercase tracking-widest">
      Your activity
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {LINKS.map(({ name, href, icon: Icon, description }) => (
        <Link
          key={href}
          href={href}
          className="group flex items-start gap-3 p-4 rounded-2xl bg-[#171717]/60 border border-white/10 hover:border-[#E10600] hover:bg-[#E10600]/5 transition-all"
        >
          <Icon className="w-5 h-5 text-[#E10600] shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="font-heading font-bold text-sm text-white">{name}</p>
            <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
          </div>
        </Link>
      ))}
    </div>
  </section>
);
