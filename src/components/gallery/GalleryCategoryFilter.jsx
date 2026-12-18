const GALLERY_CATEGORIES = [
  { id: 'all', label: 'All Photos' },
  { id: 'gaming', label: 'Gaming Setups' },
  { id: 'cafe', label: 'Café & Lounge' },
  { id: 'tournaments', label: 'Tournaments' },
  { id: 'events', label: 'Events & Pods' },
];

export const GalleryCategoryFilter = ({ selectedCategory, onSelectCategory }) => (
  <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto bg-[#171717]/80 p-2 rounded-2xl border border-white/10">
    {GALLERY_CATEGORIES.map((category) => (
      <button
        key={category.id}
        onClick={() => onSelectCategory(category.id)}
        className={`px-4 py-2 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all ${
          selectedCategory === category.id
            ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)]'
            : 'text-gray-400 hover:text-white hover:bg-white/5'
        }`}
      >
        {category.label}
      </button>
    ))}
  </div>
);
