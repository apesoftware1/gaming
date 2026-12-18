export const DesktopNav = ({
  navItems,
  currentView,
  activeSection,
  onOpenTournamentPage,
  onGoHome,
}) => (
  <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 bg-[#171717]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 shadow-lg shrink-0">
    {navItems.map((item) => {
      const isTournaments = item.id === 'tournaments';
      const isHome = item.id === 'hero';
      const isActive =
        (currentView === 'tournaments' && isTournaments) ||
        (currentView === 'home' && activeSection === item.id);

      return (
        <a
          key={item.id}
          href={item.href}
          onClick={(event) => {
            if (isTournaments && onOpenTournamentPage) {
              event.preventDefault();
              onOpenTournamentPage();
            } else if (isHome && currentView === 'tournaments' && onGoHome) {
              event.preventDefault();
              onGoHome();
            }
          }}
          className={`px-3 py-1.5 rounded-full font-heading font-bold text-[11px] xl:text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
            isActive
              ? 'bg-[#E10600] text-white shadow-[0_0_10px_rgba(225,6,0,0.5)]'
              : 'text-gray-300 hover:text-white hover:bg-white/10'
          }`}
        >
          {item.name}
        </a>
      );
    })}
  </nav>
);
