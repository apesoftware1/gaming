export const StaffPageHeader = ({ icon: Icon, eyebrow, title, description, children }) => (
  <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
    <div className="space-y-2">
      {eyebrow && (
        <div className="inline-flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-widest text-[#E10600]">
          {Icon && <Icon className="h-4 w-4" />}
          <span>{eyebrow}</span>
        </div>
      )}
      <h1 className="font-heading text-2xl font-black uppercase text-white sm:text-3xl">{title}</h1>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-gray-400">{description}</p>
      )}
    </div>
    {children}
  </header>
);
