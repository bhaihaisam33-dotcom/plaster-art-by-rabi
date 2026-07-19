import { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { FiCheckCircle, FiPackage, FiArrowLeft } from "react-icons/fi";
import api from "../services/api.js";
import { formatPKR } from "../components/PriceTag.jsx";
import Loader from "../components/Loader.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";

const statusStyles = {
  pending: "bg-yellow-500/12 text-yellow-700",
  processing: "bg-blue-500/12 text-blue-700",
  shipped: "bg-purple-500/12 text-purple-700",
  delivered: "bg-green-500/12 text-green-700",
  cancelled: "bg-red-500/12 text-red-600",
};

const OrderDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  const fetchOrder = async () => {
    try {
      const { data } = await api.get(`/orders/${id}`);
      setOrder(data.order);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrder(); }, [id]);

  const handleCancel = async () => {
    setCancelling(true);
    try {
      await api.put(`/orders/${id}/cancel`);
      fetchOrder();
    } finally {
      setCancelling(false);
    }
  };

  if (loading) return <Loader fullScreen />;
  if (!order) return (
    <div className="container-px mx-auto max-w-5xl py-20 text-center">
      <p className="font-display font-bold text-2xl text-mold">Order not found</p>
      <Link to="/orders" className="btn-primary mt-6 inline-flex">Back to orders</Link>
    </div>
  );

  return (
    <div className="container-px mx-auto max-w-5xl py-8">
      <Breadcrumb items={[{ label: "My Account", to: "/dashboard" }, { label: "Orders", to: "/orders" }, { label: `#${order._id.slice(-8).toUpperCase()}` }]} />

      {location.state?.justPlaced && (
        <div className="flex items-center gap-4 p-5 border border-sage/30 rounded-organic-sm bg-sage/8 mt-5 mb-6">
          <FiCheckCircle className="text-sage text-2xl shrink-0" />
          <div>
            <p className="font-display font-bold text-mold">Order placed successfully!</p>
            <p className="text-sm text-clay-muted">We'll start preparing your piece(s) right away.</p>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mt-5 mb-6 flex-wrap gap-3">
        <h1 className="text-xl font-display font-bold text-mold">
          Order #{order._id.slice(-8).toUpperCase()}
        </h1>
        <span className={`text-xs font-semibold px-3 py-1.5 rounded-full capitalize ${statusStyles[order.status]}`}>
          {order.status}
        </span>
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="flex flex-col gap-4">
          <div className="border border-mold/10 rounded-organic-sm overflow-hidden">
            {order.orderItems.map((item, i) => (
              <div key={i} className={`flex items-center gap-4 p-4 ${i !== 0 ? "border-t border-mold/8" : ""}`}>
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-organic-sm object-contain bg-plaster-deep border border-mold/10 shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-mold">{item.name}</p>
                  <p className="text-xs text-clay-muted mt-0.5">Qty {item.qty} × {formatPKR(item.price)}</p>
                </div>
                <p className="font-display font-bold text-mold">{formatPKR(item.price * item.qty)}</p>
              </div>
            ))}
          </div>

          <div className="border border-mold/10 rounded-organic-sm p-5">
            <h3 className="font-display font-bold text-sm text-mold mb-3">Shipping to</h3>
            <p className="text-sm text-clay-text/80 leading-relaxed">
              {order.shippingAddress.fullName}<br />
              {order.shippingAddress.address}, {order.shippingAddress.city}<br />
              {order.shippingAddress.postalCode} {order.shippingAddress.country}<br />
              {order.shippingAddress.phone}
            </p>
          </div>
        </div>

        <div className="card-relief p-5 h-fit">
          <div className="flex flex-col gap-2 text-sm text-clay-text/80 mb-4">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(order.itemsPrice)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{order.shippingPrice === 0 ? "FREE" : formatPKR(order.shippingPrice)}</span></div>
          </div>
          <div className="hairline mb-4" />
          <div className="flex justify-between font-display font-bold text-lg text-mold mb-2">
            <span>Total</span><span>{formatPKR(order.totalPrice)}</span>
          </div>
          <p className="text-xs text-clay-muted mb-5">Payment: {order.paymentMethod === "cod" ? "Cash on delivery" : "Bank transfer"}</p>

          {["pending", "processing"].includes(order.status) && (
            <button onClick={handleCancel} disabled={cancelling} className="btn-outline btn-sm w-full">
              {cancelling ? "Cancelling..." : "Cancel order"}
            </button>
          )}
          <Link to="/orders" className="mt-3 w-full flex items-center justify-center gap-1.5 text-xs text-clay-muted hover:text-mold transition-colors">
            <FiArrowLeft size={12} /> Back to all orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
