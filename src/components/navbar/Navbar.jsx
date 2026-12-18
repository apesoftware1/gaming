import { useState, useEffect } from 'react';
import { MobileMenu } from './MobileMenu';
import { BrandLogo } from './BrandLogo';
import { DesktopNav } from './DesktopNav';
import { NavbarActions } from './NavbarActions';

const NAV_ITEMS = [
  { name: 'Home', href: '/#hero', id: 'hero' },
  { name: 'Why Us', href: '/#why-us', id: 'why-us' },
  { name: 'Stations', href: '/#stations', id: 'stations' },
  { name: 'Pricing', href: '/#pricing', id: 'pricing' },
  { name: 'Tournaments', href: '/#tournaments', id: 'tournaments' },
  { name: 'Gallery', href: '/#gallery', id: 'gallery' },
  { name: 'Snacks', href: '/#menu', id: 'menu' },
  { name: 'Contact', href: '/#contact', id: 'contact' },
];

const SECTION_IDS = [
  'hero',
  'why-us',
  'stations',
  'pricing',
  'tournaments',
  'gallery',
  'menu',
  'contact',
];

const detectActiveSection = () => {
  for (const sectionId of SECTION_IDS) {
    const element = document.getElementById(sectionId);
    if (!element) continue;
    const rect = element.getBoundingClientRect();
    if (rect.top <= 200 && rect.bottom >= 200) return sectionId;
  }
  return null;
};

export const Navbar = ({
  onOpenBooking,
  onOpenTournamentPage,
  onGoHome,
  onOpenAuth,
  currentView = 'home',
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const nextSection = detectActiveSection();
      if (nextSection) setActiveSection(nextSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
          <BrandLogo onGoHome={onGoHome} />
          <DesktopNav
            navItems={NAV_ITEMS}
            currentView={currentView}
            activeSection={activeSection}
            onOpenTournamentPage={onOpenTournamentPage}
            onGoHome={onGoHome}
          />
          <NavbarActions
            onOpenBooking={onOpenBooking}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onOpenAuth={onOpenAuth}
          />
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenBooking={onOpenBooking}
        onOpenAuth={onOpenAuth}
        activeSection={activeSection}
      />
    </>
  );
};
