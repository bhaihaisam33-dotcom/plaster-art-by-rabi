import { useState, useEffect, useCallback } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import {
  FiGrid, FiBox, FiPackage, FiUsers, FiBell, FiLogOut, FiExternalLink, FiMenu, FiX, FiImage,
} from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import api from "../services/api.js";

const navItems = [
  { to: "/admin", label: "Dashboard", icon: <FiGrid />, end: true },
  { to: "/admin/products", label: "Products", icon: <FiBox /> },
  { to: "/admin/categories", label: "Categories", icon: <FiImage /> },
  { to: "/admin/orders", label: "Orders", icon: <FiPackage /> },
  { to: "/admin/users", label: "Customers", icon: <FiUsers /> },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchNotifications = useCallback(async () => {
    try {
      const { data } = await api.get("/admin/notifications");
      setNotifications(data.notifications);
      setUnreadCount(data.unreadCount);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  const handleMarkAllRead = async () => {
    try {
      await api.put("/admin/notifications/read-all");
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch {
      // ignore
    }
  };

  const SidebarContent = () => (
    <>
      <Link to="/admin" className="flex items-center gap-2.5 px-2 mb-8">
        <span className="w-9 h-9 rounded-organic-sm bg-ebony flex items-center justify-center shrink-0">
          <span className="w-3.5 h-3.5 rounded-full bg-bronze-light" />
        </span>
        <span className="leading-tight">
          <span className="block font-display font-semibold text-mold text-base">Plaster Art</span>
          <span className="block font-mono text-[10px] tracking-[0.18em] uppercase text-clay-muted -mt-0.5">
            Admin
          </span>
        </span>
      </Link>

      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-organic-sm text-sm font-medium transition-colors ${
                isActive ? "bg-mold text-plaster" : "text-clay-text hover:bg-mold/10"
              }`
            }
          >
            {item.icon} {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="hairline my-6" />

      <Link
        to="/"
        className="flex items-center gap-3 px-3 py-2.5 rounded-organic-sm text-sm font-medium text-clay-text hover:bg-mold/10"
      >
        <FiExternalLink /> View store
      </Link>
      <button
        onClick={logout}
        className="flex items-center gap-3 px-3 py-2.5 rounded-organic-sm text-sm font-medium text-bronze-dark hover:bg-mold/10 text-left"
      >
        <FiLogOut /> Logout
      </button>
    </>
  );

  return (
    <div className="min-h-screen flex bg-plaster">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-mold/10 p-5 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ebony/40" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 max-w-[85vw] bg-plaster p-5 overflow-y-auto animate-fade-in">
            <button onClick={() => setSidebarOpen(false)} className="mb-4 text-mold"><FiX size={20} /></button>
            <SidebarContent />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 glass shadow-glass">
          <div className="flex items-center justify-between px-5 lg:px-8 h-16">
            <button className="lg:hidden text-mold" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
              <FiMenu size={22} />
            </button>
            <p className="hidden lg:block font-display text-mold">
              Welcome back, {user?.name?.split(" ")[0]}
            </p>

            <div className="flex items-center gap-2 ml-auto">
              <ThemeToggle />

              <div className="relative">
                <button
                  onClick={() => setBellOpen((b) => !b)}
                  className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-mold/10 text-mold"
                  aria-label="Notifications"
                >
                  <FiBell />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-bronze" />
                  )}
                </button>

                {bellOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 max-w-[90vw] glass rounded-organic-sm shadow-relief-lg overflow-hidden animate-fade-in">
                    <div className="flex items-center justify-between px-4 py-3 border-b border-mold/10">
                      <p className="font-display text-sm text-mold">Notifications</p>
                      {unreadCount > 0 && (
                        <button onClick={handleMarkAllRead} className="text-[11px] font-mono uppercase text-bronze-dark">
                          Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="text-sm text-clay-muted text-center py-8">No notifications yet</p>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n._id}
                            className={`px-4 py-3 border-b border-mold/5 text-sm ${
                              n.isRead ? "text-clay-muted" : "text-mold"
                            }`}
                          >
                            <p className="leading-snug">{n.message}</p>
                            <p className="font-mono text-[10px] text-clay-muted mt-1">
                              {new Date(n.createdAt).toLocaleString("en-PK", {
                                day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
                              })}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              <span className="w-9 h-9 rounded-full bg-ebony text-bone flex items-center justify-center font-mono text-xs">
                {user?.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
