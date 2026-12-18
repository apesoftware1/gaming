import { Menu, Calendar, Sparkles, LogIn } from 'lucide-react';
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

    {/* Mobile Action & Hamburger */}
    <div className="flex items-center gap-2 lg:hidden shrink-0">
      <button
        onClick={onOpenAuth}
        aria-label="Sign in"
        className="p-2 rounded-xl bg-[#171717] border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] transition-colors"
      >
        <LogIn className="w-5 h-5" />
      </button>
      <button
        onClick={onOpenBooking}
        className="px-4 py-2 bg-[#E10600] text-white font-heading font-black text-xs tracking-wider uppercase rounded-lg shadow-[0_0_10px_rgba(225,6,0,0.4)] flex items-center gap-1.5"
      >
        <Calendar className="w-3.5 h-3.5 text-white" />
        <span>BOOK</span>
      </button>
      <button
        onClick={onOpenMobileMenu}
        className="p-2 rounded-xl bg-[#171717] border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] transition-colors"
        aria-label="Open mobile menu"
      >
        <Menu className="w-6 h-6" />
      </button>
    </div>
  </>
);
