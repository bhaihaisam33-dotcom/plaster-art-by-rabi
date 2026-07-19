import { Link } from "react-router-dom";
import { FiChevronRight, FiHome } from "react-icons/fi";

// items: [{ label, to? }] — last item has no "to" (current page)
const Breadcrumb = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-xs text-clay-muted">
      <Link to="/" className="flex items-center hover:text-bronze-dark transition-colors">
        <FiHome size={12} />
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <FiChevronRight size={11} />
          {item.to ? (
            <Link to={item.to} className="hover:text-bronze-dark transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-clay-text line-clamp-1 max-w-[220px]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumb;
