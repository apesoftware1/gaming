import { Menu, Calendar, Sparkles } from 'lucide-react';
import { AccountMenu } from '../auth/AccountMenu';

export const NavbarActions = ({ onOpenBooking, onOpenMobileMenu, onOpenAuth }) => (
  <>
    {/* Right Desktop Action */}
    <div className="hidden lg:flex items-center gap-3 shrink-0">
      <AccountMenu onOpenAuth={onOpenAuth} />
      <button
        onClick={onOpenBooking}
        className="relative group overflow-hidden px-6 py-2.5 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.5)] transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2 h-10 whitespace-nowrap"
      >
        <Calendar className="w-4 h-4 text-white animate-pulse" />
        <span>BOOK NOW</span>
        <Sparkles className="w-3.5 h-3.5 text-yellow-300 opacity-90" />
      </button>
    </div>

    {/* Mobile Hamburger — single, high-contrast control so it is visible on every phone */}
    <button
      onClick={onOpenMobileMenu}
      aria-label="Open menu"
      className="lg:hidden inline-flex items-center justify-center h-11 w-11 shrink-0 rounded-xl bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)] active:scale-95 transition-transform"
    >
      <Menu className="w-6 h-6" />
    </button>
  </>
);
