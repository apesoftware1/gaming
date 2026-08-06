import React, { useState, useEffect } from 'react';
import { Menu, Monitor, Calendar, Shield, Sparkles } from 'lucide-react';
import { MobileMenu } from './MobileMenu';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenTournamentPage?: () => void;
  onGoHome?: () => void;
  currentView?: 'home' | 'tournaments';
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenTournamentPage,
  onGoHome,
  currentView = 'home',
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      const sections = [
        'hero',
        'why-us',
        'stations',
        'pricing',
        'tournaments',
        'gallery',
        'menu',
        'contact',
      ];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'Why Us', href: '#why-us', id: 'why-us' },
    { name: 'Stations', href: '#stations', id: 'stations' },
    { name: 'Pricing', href: '#pricing', id: 'pricing' },
    { name: 'Tournaments', href: '#tournaments', id: 'tournaments' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Snacks', href: '#menu', id: 'menu' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-b border-white/10'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => {
              if (onGoHome) onGoHome();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group shrink-0 text-left cursor-pointer"
          >
            <div className="relative w-10 h-10 rounded-xl bg-[#171717] border border-[#E10600]/40 flex items-center justify-center group-hover:border-[#E10600] group-hover:shadow-[0_0_15px_#E10600] transition-all">
              <Monitor className="w-5 h-5 text-[#E10600] group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#E10600] rounded-full animate-ping"></span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-black text-xl tracking-wider text-white flex items-center gap-1 leading-none">
                NEXUS <span className="text-[#E10600]">GAMING</span>
              </span>
              <span className="text-[10px] text-gray-400 tracking-widest font-semibold uppercase mt-1">
                INTERNET CAFÉ & ESPORTS
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-[#171717]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 shadow-lg shrink-0">
            {navItems.map((item) => {
              const isTournaments = item.id === 'tournaments';
              const isHome = item.id === 'hero';

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    if (isTournaments && onOpenTournamentPage) {
                      e.preventDefault();
                      onOpenTournamentPage();
                    } else if (isHome && currentView === 'tournaments' && onGoHome) {
                      e.preventDefault();
                      onGoHome();
                    }
                  }}
                  className={`px-3 py-1.5 rounded-full font-heading font-bold text-[11px] xl:text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
                    (currentView === 'tournaments' && isTournaments) || (currentView === 'home' && activeSection === item.id)
                      ? 'bg-[#E10600] text-white shadow-[0_0_10px_rgba(225,6,0,0.5)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Right Desktop Action */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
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
              onClick={onOpenBooking}
              className="px-4 py-2 bg-[#E10600] text-white font-heading font-black text-xs tracking-wider uppercase rounded-lg shadow-[0_0_10px_rgba(225,6,0,0.4)] flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5 text-white" />
              <span>BOOK</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-xl bg-[#171717] border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] transition-colors"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenBooking={onOpenBooking}
        activeSection={activeSection}
      />
    </>
  );
};
