import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiBox, FiPackage, FiUsers, FiDollarSign, FiAlertTriangle, FiClock, FiChevronRight, FiEye, FiStar } from "react-icons/fi";
import api from "../../services/api.js";
import { formatPKR } from "../../components/PriceTag.jsx";
import Loader from "../../components/Loader.jsx";

const statusStyles = {
  pending: "bg-bronze/15 text-bronze-dark",
  processing: "bg-sage/15 text-sage",
  shipped: "bg-mold/10 text-mold",
  delivered: "bg-green-500/10 text-green-600",
  cancelled: "bg-red-500/10 text-red-600",
};

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [statsRes, analyticsRes] = await Promise.all([
          api.get("/admin/stats"),
          api.get("/admin/analytics"),
        ]);
        setData(statsRes.data);
        setAnalytics(analyticsRes.data.analytics);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader fullScreen />;
  if (!data) return null;

  const { stats, recentOrders, recentUsers } = data;

  const cards = [
    { label: "Total revenue", value: formatPKR(stats.totalRevenue), icon: <FiDollarSign />, to: "/admin/orders" },
    { label: "Total orders", value: stats.totalOrders, icon: <FiPackage />, to: "/admin/orders" },
    { label: "Products", value: stats.totalProducts, icon: <FiBox />, to: "/admin/products" },
    { label: "Customers", value: stats.totalUsers, icon: <FiUsers />, to: "/admin/users" },
  ];

  return (
    <div>
      <span className="eyebrow">Studio overview</span>
      <h1 className="mt-3 text-2xl md:text-3xl font-medium mb-8">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="card-relief p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-transform">
            <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center shrink-0">
              {c.icon}
            </span>
            <div>
              <p className="font-display text-xl text-mold">{c.value}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">{c.label}</p>
            </div>
          </Link>
        ))}
      </div>

      {analytics && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div className="card-relief p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-sage/15 text-sage flex items-center justify-center shrink-0">
              <FiEye />
            </span>
            <div>
              <p className="font-display text-xl text-mold">{analytics.totalVisits}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Site visits (all time)</p>
            </div>
          </div>
          <div className="card-relief p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-sage/15 text-sage flex items-center justify-center shrink-0">
              <FiEye />
            </span>
            <div>
              <p className="font-display text-xl text-mold">{analytics.visitsToday}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Visits today</p>
            </div>
          </div>
          <div className="card-relief p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center shrink-0">
              <FiStar />
            </span>
            <div>
              <p className="font-display text-xl text-mold">
                {analytics.averageRating > 0 ? analytics.averageRating : "—"}
                {analytics.averageRating > 0 && <span className="text-sm text-clay-muted">/5</span>}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Average rating</p>
            </div>
          </div>
          <div className="card-relief p-5 flex items-center gap-4">
            <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center shrink-0">
              <FiStar />
            </span>
            <div>
              <p className="font-display text-xl text-mold">{analytics.totalReviews}</p>
              <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Total reviews</p>
            </div>
          </div>
        </div>
      )}

      {(stats.pendingOrders > 0 || stats.lowStockProducts > 0) && (
        <div className="grid sm:grid-cols-2 gap-5 mb-8">
          {stats.pendingOrders > 0 && (
            <div className="card-relief p-5 flex items-center gap-4 border-bronze/30">
              <span className="w-11 h-11 rounded-full bg-bronze/15 text-bronze-dark flex items-center justify-center shrink-0">
                <FiClock />
              </span>
              <p className="text-sm">
                <span className="font-display text-mold">{stats.pendingOrders}</span> order
                {stats.pendingOrders > 1 ? "s" : ""} waiting to be processed
              </p>
            </div>
          )}
          {stats.lowStockProducts > 0 && (
            <div className="card-relief p-5 flex items-center gap-4">
              <span className="w-11 h-11 rounded-full bg-red-500/10 text-red-600 flex items-center justify-center shrink-0">
                <FiAlertTriangle />
              </span>
              <p className="text-sm">
                <span className="font-display text-mold">{stats.lowStockProducts}</span> piece
                {stats.lowStockProducts > 1 ? "s" : ""} running low on stock (5 or fewer left)
              </p>
            </div>
          )}
        </div>
      )}

      {analytics && (
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="card-relief p-6">
            <h3 className="font-display text-lg mb-5">Visits — last 7 days</h3>
            <div className="flex items-end gap-3 h-32">
              {analytics.last7Days.map((d) => {
                const max = Math.max(...analytics.last7Days.map((x) => x.count), 1);
                const heightPct = Math.max((d.count / max) * 100, d.count > 0 ? 8 : 2);
                return (
                  <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <span className="font-mono text-[10px] text-clay-muted">{d.count}</span>
                    <div
                      className="w-full rounded-organic-sm bg-bronze/70 transition-all duration-500"
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="font-mono text-[10px] uppercase text-clay-muted">{d.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card-relief p-6">
            <h3 className="font-display text-lg mb-4">Recent reviews</h3>
            {analytics.recentReviews.length === 0 ? (
              <p className="text-sm text-clay-muted py-6 text-center">No reviews yet</p>
            ) : (
              <div className="flex flex-col gap-3">
                {analytics.recentReviews.map((r, i) => (
                  <div key={i} className="p-3 rounded-organic-sm bg-mold/5">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm text-mold font-medium truncate max-w-[180px]">{r.productName}</p>
                      <span className="font-mono text-[10px] text-bronze-dark">{"★".repeat(r.rating)}</span>
                    </div>
                    <p className="text-xs text-clay-muted line-clamp-2">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card-relief p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg">Recent orders</h3>
            <Link to="/admin/orders" className="text-xs font-mono uppercase text-bronze-dark">View all</Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-clay-muted py-6 text-center">No orders yet</p>
          ) : (
            <div className="flex flex-col gap-3">
              {recentOrders.map((o) => (
                <Link key={o._id} to={`/admin/orders/${o._id}`} className="flex items-center gap-3 p-3 rounded-organic-sm hover:bg-mold/5">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-mold truncate">{o.user?.name || "Unknown customer"}</p>
                    <p className="text-xs text-clay-muted font-mono">#{o._id.slice(-8).toUpperCase()}</p>
                  </div>
                  <span className={`chip ${statusStyles[o.status]}`}>{o.status}</span>
                  <p className="font-display text-sm text-mold">{formatPKR(o.totalPrice)}</p>
                  <FiChevronRight className="text-clay-muted shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="card-relief p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-lg">Recent signups</h3>
            <Link to="/admin/users" className="text-xs font-mono uppercase text-bronze-dark">View all</Link>
          </div>
          {recentUsers.length === 0 ? (
            <p className="text-sm text-clay-muted py-6 text-center">No customers yet</p>
          ) : (
            <div className="flex flex-col gap-3">
              {recentUsers.map((u) => (
                <div key={u._id} className="flex items-center gap-3 p-3 rounded-organic-sm">
                  <span className="w-9 h-9 rounded-full bg-ebony text-bone flex items-center justify-center font-mono text-xs shrink-0">
                    {u.name?.charAt(0)?.toUpperCase()}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-mold truncate">{u.name}</p>
                    <p className="text-xs text-clay-muted truncate">{u.email}</p>
                  </div>
                  <p className="font-mono text-[10px] text-clay-muted shrink-0">
                    {new Date(u.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short" })}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
