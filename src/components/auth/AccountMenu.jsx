'use client';

import Link from 'next/link';
import { Bell, LogIn, LogOut, User, Ticket, Receipt, Trophy, UserRound, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../lib/auth/useAuth';
import { canOpenStaffPortal } from '../../lib/staff/staffNav';
import { isSuspended } from '../../lib/staff/staffAccess';

const SIGN_IN_BUTTON_CLASSNAME =
  'px-4 py-2.5 rounded-xl bg-[#171717] border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] font-heading font-bold text-xs tracking-wider uppercase transition-colors flex items-center gap-2 h-10 whitespace-nowrap';

/**
 * The single place the navbar reflects session state. Keeps the signed-in
 * display name visible and is the entry point into the auth modal when anonymous.
 */
export const AccountMenu = ({ onOpenAuth }) => {
  const { user, status, logout } = useAuth();

  if (status === 'authenticated' && user) {
    return (
      <div className="flex items-center gap-2">
        <span className="hidden xl:flex items-center gap-2 px-3 h-10 rounded-xl bg-[#171717] border border-white/10 text-xs text-gray-300">
          <User className="w-3.5 h-3.5 text-[#E10600]" />
          <span className="font-heading font-bold max-w-[10rem] truncate">
            {user.displayName ?? user.email}
          </span>
        </span>
        <Link href="/account" className={SIGN_IN_BUTTON_CLASSNAME}>
          <UserRound className="w-4 h-4" />
          <span>ACCOUNT</span>
        </Link>
        <Link href="/account/notifications" className={SIGN_IN_BUTTON_CLASSNAME}>
          <Bell className="w-4 h-4" />
          <span>NOTIFICATIONS</span>
        </Link>
        <Link href="/bookings" className={SIGN_IN_BUTTON_CLASSNAME}>
          <Ticket className="w-4 h-4" />
          <span>MY BOOKINGS</span>
        </Link>
        <Link href="/orders" className={SIGN_IN_BUTTON_CLASSNAME}>
          <Receipt className="w-4 h-4" />
          <span>MY ORDERS</span>
        </Link>
        <Link href="/my-tournaments" className={SIGN_IN_BUTTON_CLASSNAME}>
          <Trophy className="w-4 h-4" />
          <span>MY TOURNAMENTS</span>
        </Link>
        {canOpenStaffPortal(user.role) && !isSuspended(user) && (
          <Link href="/staff" className={SIGN_IN_BUTTON_CLASSNAME}>
            <ShieldCheck className="w-4 h-4" />
            <span>STAFF</span>
          </Link>
        )}
        <button onClick={logout} className={SIGN_IN_BUTTON_CLASSNAME} aria-label="Sign out">
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <button onClick={onOpenAuth} className={SIGN_IN_BUTTON_CLASSNAME} disabled={status === 'loading'}>
      <LogIn className="w-4 h-4" />
      <span>{status === 'loading' ? '…' : 'SIGN IN'}</span>
    </button>
  );
};
