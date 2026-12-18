export const StationTypeFilter = ({ filters, activeFilter, onSelect }) => (
  <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto bg-[#171717]/80 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
    {filters.map((filter) => {
      const FilterIcon = filter.icon;
      const isActive = activeFilter === filter.id;
      return (
        <button
          key={filter.id}
          onClick={() => onSelect(filter.id)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all ${
            isActive
              ? 'bg-[#E10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.5)]'
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <FilterIcon className="w-4 h-4" />
          <span>{filter.label}</span>
        </button>
      );
    })}
  </div>
);
