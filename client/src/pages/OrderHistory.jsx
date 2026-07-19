import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiPackage, FiChevronRight } from "react-icons/fi";
import api from "../services/api.js";
import { formatPKR } from "../components/PriceTag.jsx";
import Loader from "../components/Loader.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";

const statusStyles = {
  pending: "bg-yellow-500/12 text-yellow-700 dark:text-yellow-400",
  processing: "bg-blue-500/12 text-blue-700 dark:text-blue-400",
  shipped: "bg-purple-500/12 text-purple-700 dark:text-purple-400",
  delivered: "bg-green-500/12 text-green-700 dark:text-green-400",
  cancelled: "bg-red-500/12 text-red-600",
};

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/orders/my");
        setOrders(data.orders);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader fullScreen />;

  return (
    <div className="container-px mx-auto max-w-5xl py-8">
      <Breadcrumb items={[{ label: "My Account", to: "/dashboard" }, { label: "Orders" }]} />
      <h1 className="mt-5 text-xl font-display font-bold text-mold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20 border border-mold/10 rounded-organic-sm">
          <FiPackage className="text-4xl text-clay-muted mx-auto mb-4" />
          <p className="font-display font-bold text-xl text-mold">No orders yet</p>
          <p className="text-clay-muted mt-2 text-sm">Once you place an order, it'll appear here.</p>
          <Link to="/shop" className="btn-primary mt-6 inline-flex">Start shopping</Link>
        </div>
      ) : (
        <div className="border border-mold/10 rounded-organic-sm overflow-hidden">
          {orders.map((order, i) => (
            <Link
              key={order._id}
              to={`/orders/${order._id}`}
              className={`flex items-center gap-5 p-4 hover:bg-plaster-deep/40 transition-colors ${
                i !== 0 ? "border-t border-mold/8" : ""
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-bronze/12 text-bronze-dark flex items-center justify-center shrink-0">
                <FiPackage size={16} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-mold">
                  Order #{order._id.slice(-8).toUpperCase()}
                </p>
                <p className="text-xs text-clay-muted mt-0.5">
                  {new Date(order.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                  {" · "}{order.orderItems.length} item{order.orderItems.length > 1 ? "s" : ""}
                </p>
              </div>
              <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full capitalize ${statusStyles[order.status]}`}>
                {order.status}
              </span>
              <p className="font-display font-bold text-mold text-sm">{formatPKR(order.totalPrice)}</p>
              <FiChevronRight className="text-clay-muted shrink-0" size={16} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
