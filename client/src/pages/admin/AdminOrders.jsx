import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import api from "../../services/api.js";
import { formatPKR } from "../../components/PriceTag.jsx";
import Loader from "../../components/Loader.jsx";

const statusOptions = ["all", "pending", "processing", "shipped", "delivered", "cancelled"];
const statusStyles = {
  pending: "bg-bronze/15 text-bronze-dark",
  processing: "bg-sage/15 text-sage",
  shipped: "bg-mold/10 text-mold",
  delivered: "bg-green-500/10 text-green-600",
  cancelled: "bg-red-500/10 text-red-600",
};

const AdminOrders = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get("status") || "all";
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/admin/orders", { params: { status, limit: 50 } });
        setOrders(data.orders);
        setTotal(data.total);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [status]);

  return (
    <div>
      <span className="eyebrow">{total} total orders</span>
      <h1 className="mt-3 text-2xl md:text-3xl font-medium mb-6">Orders</h1>

      <div className="flex flex-wrap gap-2 mb-6">
        {statusOptions.map((s) => (
          <button
            key={s}
            onClick={() => setSearchParams(s === "all" ? {} : { status: s })}
            className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-colors ${
              status === s ? "bg-mold text-plaster" : "bg-mold/10 text-clay-text hover:bg-mold/15"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : orders.length === 0 ? (
        <div className="card-relief p-12 text-center text-clay-muted">No orders found for this filter.</div>
      ) : (
        <div className="card-relief overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-mold/10 text-left">
                  <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Order</th>
                  <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Customer</th>
                  <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Date</th>
                  <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Total</th>
                  <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Status</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o._id} className="border-b border-mold/5 last:border-0 hover:bg-mold/5">
                    <td className="p-4 font-mono text-xs text-clay-muted">#{o._id.slice(-8).toUpperCase()}</td>
                    <td className="p-4">
                      <p className="text-mold">{o.user?.name || "—"}</p>
                      <p className="text-xs text-clay-muted">{o.user?.email}</p>
                    </td>
                    <td className="p-4 text-clay-text">
                      {new Date(o.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="p-4 text-mold">{formatPKR(o.totalPrice)}</td>
                    <td className="p-4"><span className={`chip ${statusStyles[o.status]}`}>{o.status}</span></td>
                    <td className="p-4 text-right">
                      <Link to={`/admin/orders/${o._id}`} className="inline-flex items-center text-bronze-dark text-xs font-mono uppercase">
                        View <FiChevronRight />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
