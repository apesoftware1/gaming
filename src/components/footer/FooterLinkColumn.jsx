export const FooterLinkColumn = ({ title, links }) => (
  <div className="space-y-3">
    <h4 className="font-heading font-extrabold text-white text-sm uppercase tracking-wider">
      {title}
    </h4>
    <ul className="space-y-2 text-xs">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a href={href} className="hover:text-[#E10600] transition-colors">
            {label}
          </a>
        </li>
      ))}
    </ul>
  </div>
);
