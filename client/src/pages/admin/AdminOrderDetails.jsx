import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { FiArrowLeft, FiCheck } from "react-icons/fi";
import api from "../../services/api.js";
import { formatPKR } from "../../components/PriceTag.jsx";
import Loader from "../../components/Loader.jsx";

const statusOptions = ["pending", "processing", "shipped", "delivered", "cancelled"];

const AdminOrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const fetchOrder = async () => {
    try {
      const { data } = await api.get(`/admin/orders/${id}`);
      setOrder(data.order);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleStatusChange = async (status) => {
    setSaving(true);
    try {
      const { data } = await api.put(`/admin/orders/${id}/status`, { status });
      setOrder(data.order);
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePaid = async () => {
    setSaving(true);
    try {
      const { data } = await api.put(`/admin/orders/${id}/status`, { isPaid: !order.isPaid });
      setOrder(data.order);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader fullScreen />;
  if (!order) return <p className="text-clay-muted">Order not found.</p>;

  return (
    <div className="max-w-4xl">
      <Link to="/admin/orders" className="inline-flex items-center gap-2 text-sm text-clay-muted hover:text-mold mb-4">
        <FiArrowLeft /> Back to orders
      </Link>
      <span className="eyebrow">Order #{order._id.slice(-8).toUpperCase()}</span>
      <h1 className="mt-3 text-2xl md:text-3xl font-medium mb-8">Order details</h1>

      <div className="grid lg:grid-cols-[1fr_320px] gap-8">
        <div className="flex flex-col gap-4">
          {order.orderItems.map((item, i) => (
            <div key={i} className="card-relief p-5 flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-organic-sm object-contain bg-plaster-deep" />
              <div className="flex-1">
                <p className="text-mold font-medium">{item.name}</p>
                <p className="text-sm text-clay-muted">Qty {item.qty} × {formatPKR(item.price)}</p>
              </div>
              <p className="font-display text-mold">{formatPKR(item.price * item.qty)}</p>
            </div>
          ))}

          <div className="card-relief p-6 grid sm:grid-cols-2 gap-6 mt-2">
            <div>
              <h3 className="font-display text-base mb-3">Customer</h3>
              <p className="text-sm text-clay-text/80">
                {order.user?.name}<br />
                {order.user?.email}<br />
                {order.user?.phone}
              </p>
            </div>
            <div>
              <h3 className="font-display text-base mb-3">Shipping to</h3>
              <p className="text-sm text-clay-text/80 leading-relaxed">
                {order.shippingAddress.fullName}<br />
                {order.shippingAddress.address}, {order.shippingAddress.city}<br />
                {order.shippingAddress.postalCode} {order.shippingAddress.country}<br />
                {order.shippingAddress.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="card-relief p-7 h-fit">
          <div className="hairline mb-4" />
          <div className="flex flex-col gap-2 text-sm text-clay-text/80">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPKR(order.itemsPrice)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{order.shippingPrice === 0 ? "Free" : formatPKR(order.shippingPrice)}</span></div>
          </div>
          <div className="hairline my-4" />
          <div className="flex justify-between font-display text-lg text-mold mb-6">
            <span>Total</span><span>{formatPKR(order.totalPrice)}</span>
          </div>

          <label className="field-label">Order status</label>
          <select
            value={order.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            disabled={saving}
            className="field-input mb-4"
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <button
            onClick={handleTogglePaid}
            disabled={saving}
            className={`btn-sm w-full ${order.isPaid ? "btn-outline" : "btn-primary"}`}
          >
            {order.isPaid ? <><FiCheck /> Marked as paid</> : "Mark as paid"}
          </button>

          {saved && <p className="text-xs text-bronze-dark mt-3 text-center">Status updated</p>}

          <p className="text-xs text-clay-muted font-mono uppercase tracking-wider mt-5">
            Payment: {order.paymentMethod === "cod" ? "Cash on delivery" : "Bank transfer"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminOrderDetails;
