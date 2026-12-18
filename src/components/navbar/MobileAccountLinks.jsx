'use client';

import Link from 'next/link';
import { Bell, LogIn, Receipt, ShieldCheck, Ticket, Trophy, UserRound } from 'lucide-react';
import { useAuth } from '../../lib/auth/useAuth';
import { canOpenStaffPortal } from '../../lib/staff/staffNav';
import { isSuspended } from '../../lib/staff/staffAccess';

export const MOBILE_LINK_CLASS_NAME =
  'flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-[#E10600]/10 hover:border hover:border-[#E10600]/30 transition-all font-medium text-base group';

const ACCOUNT_LINKS = [
  { name: 'Account', href: '/account', icon: UserRound },
  { name: 'Notifications', href: '/account/notifications', icon: Bell },
  { name: 'My Bookings', href: '/bookings', icon: Ticket },
  { name: 'My Orders', href: '/orders', icon: Receipt },
  { name: 'My Tournaments', href: '/my-tournaments', icon: Trophy },
];

/**
 * The session-dependent entries of the mobile menu. Mirrors the desktop account menu: an anonymous
 * visitor is offered the sign-in entry, a signed-in account gets its pages plus the staff portal
 * when its role can open one, and a suspended account is offered nothing.
 */
export const MobileAccountLinks = ({ onClose, onOpenAuth }) => {
  const { user, status } = useAuth();

  if (!user) {
    return (
      <button
        onClick={() => {
          onClose();
          onOpenAuth?.();
        }}
        disabled={status === 'loading'}
        className={MOBILE_LINK_CLASS_NAME}
      >
        <LogIn className="w-5 h-5 text-[#E10600] group-hover:scale-110 transition-transform" />
        <span>Sign in / Create account</span>
      </button>
    );
  }

  return (
    <>
      {ACCOUNT_LINKS.map(({ name, href, icon: Icon }) => (
        <Link key={href} href={href} onClick={onClose} className={MOBILE_LINK_CLASS_NAME}>
          <Icon className="w-5 h-5 text-[#E10600] group-hover:scale-110 transition-transform" />
          <span>{name}</span>
        </Link>
      ))}
      {!isSuspended(user) && canOpenStaffPortal(user.role) && (
        <Link href="/staff" onClick={onClose} className={MOBILE_LINK_CLASS_NAME}>
          <ShieldCheck className="w-5 h-5 text-[#E10600] group-hover:scale-110 transition-transform" />
          <span>Staff Portal</span>
        </Link>
      )}
    </>
  );
};
