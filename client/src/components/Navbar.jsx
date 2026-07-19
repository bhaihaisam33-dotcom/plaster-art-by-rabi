import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiMenu, FiX, FiPhone, FiChevronDown } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const categoryLinks = [
  { to: "/shop", label: "All Categories" },
  { to: "/shop?category=wall-art", label: "Wall Art" },
  { to: "/shop?category=sculptures", label: "Sculptures" },
  { to: "/shop?category=decor-pieces", label: "Decor Pieces" },
  { to: "/shop?category=custom-orders", label: "Custom Orders" },
  { to: "/shop?category=miniatures", label: "Miniatures" },
];

// A Daraz/Amazon-style header: a dark top utility strip, a big primary bar
// with logo + a dominant center search field + account/cart icons, and a
// horizontal category strip underneath — instead of the previous single
// slim boutique navbar.
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { isAuthenticated, user, logout } = useAuth();
  const { itemsCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility strip */}
      <div className="hidden md:block bg-ebony text-bone/80">
        <div className="container-px mx-auto max-w-7xl flex items-center justify-between h-9 text-xs">
          <p>Welcome to Plaster Art by Rabi — handcrafted plaster pieces, made to order</p>
          <div className="flex items-center gap-5">
            <a href="tel:03267498636" className="flex items-center gap-1.5 hover:text-bone transition-colors">
              <FiPhone size={12} /> 0326 7498636
            </a>
            <Link to="/contact" className="hover:text-bone transition-colors">Help</Link>
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Main bar: logo + big search + icons */}
      <div className="bg-plaster border-b border-mold/10 shadow-glass">
        <div className="container-px mx-auto max-w-7xl flex items-center gap-4 lg:gap-8 h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 lg:w-10 lg:h-10 rounded-organic-sm bg-bronze flex items-center justify-center shadow-relief-sm">
              <span className="w-3.5 h-3.5 rounded-full bg-bone" />
            </span>
            <span className="leading-tight hidden sm:block">
              <span className="block font-display font-bold text-mold text-base lg:text-lg">
                Plaster Art
              </span>
              <span className="block font-mono text-[9px] tracking-[0.2em] uppercase text-clay-muted -mt-0.5">
                by Rabi
              </span>
            </span>
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative w-full flex">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for wall art, sculptures, decor pieces..."
                className="w-full pl-4 pr-12 py-3 text-sm rounded-l-organic-sm bg-plaster-deep border border-r-0 border-mold/15 text-mold focus:bg-plaster focus:border-bronze outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label="Search"
                className="px-5 rounded-r-organic-sm bg-bronze hover:bg-bronze-dark text-bone flex items-center justify-center transition-colors"
              >
                <FiSearch size={18} />
              </button>
            </div>
          </form>

          <div className="hidden md:flex items-center gap-1 ml-auto">
            <Link
              to="/wishlist"
              className="flex flex-col items-center justify-center px-3 py-1.5 rounded-organic-sm hover:bg-mold/8 text-mold transition-colors"
            >
              <FiHeart size={19} />
              <span className="text-[10px] font-medium mt-0.5">Saved</span>
            </Link>

            <Link
              to="/cart"
              className="relative flex flex-col items-center justify-center px-3 py-1.5 rounded-organic-sm hover:bg-mold/8 text-mold transition-colors"
            >
              <FiShoppingBag size={19} />
              {itemsCount > 0 && (
                <span className="absolute top-0 right-1 w-[18px] h-[18px] min-w-[18px] px-1 rounded-full bg-bronze text-[10px] font-mono text-bone flex items-center justify-center">
                  {itemsCount}
                </span>
              )}
              <span className="text-[10px] font-medium mt-0.5">Cart</span>
            </Link>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex flex-col items-center justify-center px-3 py-1.5 rounded-organic-sm hover:bg-mold/8 text-mold transition-colors">
                  <FiUser size={19} />
                  <span className="text-[10px] font-medium mt-0.5 flex items-center gap-0.5">
                    Account <FiChevronDown size={10} />
                  </span>
                </button>
                <div className="absolute right-0 top-full pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="glass rounded-organic-sm p-2 flex flex-col shadow-relief-lg">
                    <span className="px-3 py-1.5 text-xs text-clay-muted truncate">
                      Hi, {user?.name?.split(" ")[0]}
                    </span>
                    <Link to="/dashboard" className="px-3 py-2 text-sm rounded-md hover:bg-plaster-deep text-mold">
                      Dashboard
                    </Link>
                    <Link to="/orders" className="px-3 py-2 text-sm rounded-md hover:bg-plaster-deep text-mold">
                      My Orders
                    </Link>
                    <button
                      onClick={logout}
                      className="px-3 py-2 text-sm rounded-md hover:bg-plaster-deep text-left text-bronze-dark"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-bronze btn-sm ml-2">
                Sign in
              </Link>
            )}
          </div>

          <button
            className="md:hidden ml-auto w-10 h-10 flex items-center justify-center text-mold"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Category strip */}
      <div className="hidden md:block bg-mold">
        <div className="container-px mx-auto max-w-7xl flex items-center gap-7 h-11 overflow-x-auto">
          {categoryLinks.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={i === 0}
              className={({ isActive }) =>
                `whitespace-nowrap text-xs font-medium tracking-wide transition-colors ${
                  isActive ? "text-bronze-light" : "text-bone/75 hover:text-bone"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <span className="ml-auto whitespace-nowrap text-xs text-bone/75">
            <Link to="/about" className="hover:text-bone transition-colors mr-6">About</Link>
            <Link to="/contact" className="hover:text-bone transition-colors">Contact</Link>
          </span>
        </div>
      </div>

      {/* Mobile search bar (always visible under header on mobile) */}
      <div className="md:hidden bg-plaster border-b border-mold/10 px-4 py-2.5">
        <form onSubmit={handleSearch} className="relative flex">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-4 pr-11 py-2.5 text-sm rounded-organic-sm bg-plaster-deep border border-mold/15 text-mold focus:border-bronze outline-none transition-colors"
          />
          <button type="submit" aria-label="Search" className="absolute right-1 top-1/2 -translate-y-1/2 w-9 h-9 rounded-organic-sm bg-bronze text-bone flex items-center justify-center">
            <FiSearch size={16} />
          </button>
        </form>
      </div>

      {open && (
        <div className="md:hidden glass border-t border-mold/10 animate-fade-in">
          <div className="container-px py-5 flex flex-col gap-3.5">
            {categoryLinks.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={i === 0}
                onClick={() => setOpen(false)}
                className="font-body text-base font-medium text-mold"
              >
                {link.label}
              </NavLink>
            ))}
            <div className="hairline" />
            <Link to="/about" onClick={() => setOpen(false)} className="text-mold">About</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="text-mold">Contact</Link>
            <div className="hairline" />
            <Link to="/wishlist" onClick={() => setOpen(false)} className="flex items-center gap-2 text-mold">
              <FiHeart /> Wishlist
            </Link>
            <Link to="/cart" onClick={() => setOpen(false)} className="flex items-center gap-2 text-mold">
              <FiShoppingBag /> Cart ({itemsCount})
            </Link>
            <div className="flex items-center justify-between">
              <span className="text-sm text-mold">Theme</span>
              <ThemeToggle />
            </div>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)} className="flex items-center gap-2 text-mold">
                  <FiUser /> Dashboard
                </Link>
                <button onClick={() => { logout(); setOpen(false); }} className="btn-outline btn-sm w-fit">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="btn-bronze btn-sm w-fit">
                Sign in
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
