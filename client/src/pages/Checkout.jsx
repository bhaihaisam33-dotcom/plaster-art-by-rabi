import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiCheckCircle, FiTruck, FiShield, FiLock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { formatPKR } from "../components/PriceTag.jsx";
import { openWhatsApp } from "../utils/whatsapp.js";
import Breadcrumb from "../components/Breadcrumb.jsx";
import api from "../services/api.js";

const Checkout = () => {
  const { cartItems, itemsPrice, shippingPrice, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: user?.name || "",
    address: user?.address?.address || "",
    city: user?.address?.city || "",
    postalCode: user?.address?.postalCode || "",
    country: user?.address?.country || "Pakistan",
    phone: user?.phone || "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  if (cartItems.length === 0) {
    return (
      <div className="container-px mx-auto max-w-7xl py-24 text-center">
        <p className="font-display font-bold text-2xl text-mold">Nothing to check out</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Shop now</Link>
      </div>
    );
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleOrderOnWhatsApp = () => {
    const itemLines = cartItems
      .map((item) => `• ${item.name} × ${item.qty} — ${formatPKR(item.price * item.qty)}`)
      .join("\n");
    const message = `Hi! I'd like to place this order:\n\n${itemLines}\n\nTotal: ${formatPKR(totalPrice)}\n\nName: ${form.fullName || "—"}\nAddress: ${form.address || "—"}, ${form.city || "—"}\nPhone: ${form.phone || "—"}\n\nPlease confirm and let me know next steps.`;
    openWhatsApp(message);
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError("");
    setPlacing(true);
    try {
      const orderItems = cartItems.map((item) => ({ product: item.product, name: item.name, qty: item.qty }));
      const { data } = await api.post("/orders", { orderItems, shippingAddress: form, paymentMethod });
      clearCart();
      navigate(`/orders/${data.order._id}`, { state: { justPlaced: true } });
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-6">
      <Breadcrumb items={[{ label: "Cart", to: "/cart" }, { label: "Checkout" }]} />

      {/* Step indicator */}
      <div className="flex items-center gap-3 mt-5 mb-8">
        <span className="flex items-center gap-2 text-sm font-medium text-clay-muted">
          <span className="w-6 h-6 rounded-full bg-mold/15 text-mold flex items-center justify-center text-xs">1</span>
          Cart
        </span>
        <div className="h-px flex-1 bg-mold/15" />
        <span className="flex items-center gap-2 text-sm font-medium text-bronze-dark">
          <span className="w-6 h-6 rounded-full bg-bronze text-bone flex items-center justify-center text-xs">2</span>
          Checkout
        </span>
        <div className="h-px flex-1 bg-mold/15" />
        <span className="flex items-center gap-2 text-sm font-medium text-clay-muted">
          <span className="w-6 h-6 rounded-full bg-mold/15 text-mold flex items-center justify-center text-xs">3</span>
          Confirmed
        </span>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid lg:grid-cols-[1fr_380px] gap-6">
        <div className="flex flex-col gap-5">
          {/* Shipping */}
          <div className="border border-mold/10 rounded-organic-sm p-5 bg-plaster-deep/30">
            <h3 className="font-display font-bold text-base text-mold mb-5 flex items-center gap-2">
              <FiTruck className="text-bronze-dark" size={16} /> Delivery address
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="field-label">Full name</label>
                <input name="fullName" required value={form.fullName} onChange={handleChange} className="field-input" placeholder="Your full name" />
              </div>
              <div className="sm:col-span-2">
                <label className="field-label">Street address</label>
                <input name="address" required value={form.address} onChange={handleChange} className="field-input" placeholder="House no, street, area" />
              </div>
              <div>
                <label className="field-label">City</label>
                <input name="city" required value={form.city} onChange={handleChange} className="field-input" placeholder="Lahore" />
              </div>
              <div>
                <label className="field-label">Postal code</label>
                <input name="postalCode" value={form.postalCode} onChange={handleChange} className="field-input" placeholder="54000" />
              </div>
              <div>
                <label className="field-label">Country</label>
                <input name="country" value={form.country} onChange={handleChange} className="field-input" />
              </div>
              <div>
                <label className="field-label">Phone number</label>
                <input name="phone" required value={form.phone} onChange={handleChange} className="field-input" placeholder="03xx xxxxxxx" />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="border border-mold/10 rounded-organic-sm p-5 bg-plaster-deep/30">
            <h3 className="font-display font-bold text-base text-mold mb-5 flex items-center gap-2">
              <FiLock className="text-bronze-dark" size={16} /> Payment method
            </h3>
            <div className="flex flex-col gap-3">
              {[
                { value: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives at your door" },
                { value: "bank-transfer", label: "Bank Transfer", desc: "Bank details sent to your email after ordering" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex items-center gap-4 p-4 rounded-organic-sm border-2 cursor-pointer transition-colors ${
                    paymentMethod === opt.value ? "border-bronze bg-bronze/5" : "border-mold/12 hover:border-mold/25"
                  }`}
                >
                  <input type="radio" name="paymentMethod" checked={paymentMethod === opt.value} onChange={() => setPaymentMethod(opt.value)} className="accent-bronze w-4 h-4" />
                  <div>
                    <p className="text-sm font-semibold text-mold">{opt.label}</p>
                    <p className="text-xs text-clay-muted">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Order summary */}
        <div>
          <div className="card-relief p-5 sticky top-24">
            <h3 className="font-display font-bold text-base text-mold mb-4">Order Summary</h3>

            <div className="flex flex-col gap-2.5 max-h-56 overflow-y-auto mb-4">
              {cartItems.map((item) => (
                <div key={item.product} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-organic-sm object-contain bg-plaster-deep border border-mold/10 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-mold line-clamp-1">{item.name}</p>
                    <p className="text-[11px] text-clay-muted">Qty {item.qty}</p>
                  </div>
                  <p className="text-xs font-bold text-mold">{formatPKR(item.price * item.qty)}</p>
                </div>
              ))}
            </div>

            <div className="hairline mb-3" />

            <div className="flex flex-col gap-2 text-sm mb-1">
              <div className="flex justify-between text-clay-text">
                <span>Subtotal</span><span>{formatPKR(itemsPrice)}</span>
              </div>
              <div className="flex justify-between text-clay-text">
                <span>Delivery</span>
                <span className={shippingPrice === 0 ? "text-sage font-medium" : ""}>{shippingPrice === 0 ? "FREE" : formatPKR(shippingPrice)}</span>
              </div>
            </div>

            <div className="hairline my-3" />

            <div className="flex justify-between font-display font-bold text-lg text-mold mb-5">
              <span>Total</span><span>{formatPKR(totalPrice)}</span>
            </div>

            {error && <p className="text-xs text-red-600 mb-3">{error}</p>}

            <button type="submit" disabled={placing} className="btn-primary w-full">
              <FiCheckCircle size={15} /> {placing ? "Placing order..." : "Place Order"}
            </button>

            <button type="button" onClick={handleOrderOnWhatsApp} className="mt-2.5 w-full flex items-center justify-center gap-2 py-2.5 rounded-organic-sm border border-[#25D366]/40 text-[#1f9e54] dark:text-[#3ddc84] text-xs font-medium hover:bg-[#25D366]/10 transition-colors">
              <FaWhatsapp size={15} /> Or order via WhatsApp
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-clay-muted mt-4">
              <FiShield size={11} /> Secure checkout
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
