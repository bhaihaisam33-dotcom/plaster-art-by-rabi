import { NavLink } from "react-router-dom";
import { FiHome, FiGrid, FiShoppingBag, FiHeart, FiUser } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const MobileTabBar = () => {
  const { itemsCount } = useCart();
  const { isAuthenticated } = useAuth();

  const tabs = [
    { to: "/", label: "Home", icon: <FiHome size={20} />, end: true },
    { to: "/shop", label: "Shop", icon: <FiGrid size={20} /> },
    { to: "/cart", label: "Cart", icon: <FiShoppingBag size={20} />, badge: itemsCount },
    { to: "/wishlist", label: "Saved", icon: <FiHeart size={20} /> },
    { to: isAuthenticated ? "/dashboard" : "/login", label: "Account", icon: <FiUser size={20} /> },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-plaster border-t border-mold/10 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-5 h-16">
        {tabs.map((tab) => (
          <NavLink
            key={tab.label}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors ${
                isActive ? "text-bronze-dark" : "text-clay-muted"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`relative transition-transform ${isActive ? "scale-110" : ""}`}>
                  {tab.icon}
                  {tab.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-bronze text-bone text-[9px] font-mono flex items-center justify-center">
                      {tab.badge > 9 ? "9+" : tab.badge}
                    </span>
                  )}
                </span>
                <span>{tab.label}</span>
                {isActive && (
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-bronze" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default MobileTabBar;
