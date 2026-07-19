import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiPackage, FiHeart, FiSave, FiEdit2 } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import api from "../services/api.js";

const Dashboard = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    address: {
      address: user?.address?.address || "",
      city: user?.address?.city || "",
      postalCode: user?.address?.postalCode || "",
      country: user?.address?.country || "Pakistan",
    },
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [stats, setStats] = useState({ orders: 0, wishlist: 0 });

  useEffect(() => {
    const load = async () => {
      try {
        const [ordersRes, wishlistRes] = await Promise.all([api.get("/orders/my"), api.get("/wishlist")]);
        setStats({ orders: ordersRes.data.orders.length, wishlist: wishlistRes.data.wishlist.length });
      } catch {}
    };
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container-px mx-auto max-w-5xl py-8">
      <Breadcrumb items={[{ label: "My Account" }]} />
      <h1 className="mt-5 text-xl font-display font-bold text-mold mb-6">My Account</h1>

      {/* Account info banner */}
      <div className="flex items-center gap-4 p-5 border border-mold/10 rounded-organic-sm bg-plaster-deep/40 mb-6">
        <span className="w-14 h-14 rounded-full bg-bronze flex items-center justify-center text-bone font-display font-bold text-xl shrink-0">
          {user?.name?.charAt(0)?.toUpperCase()}
        </span>
        <div>
          <p className="font-display font-bold text-mold">{user?.name}</p>
          <p className="text-sm text-clay-muted">{user?.email}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {[
          { icon: <FiPackage />, value: stats.orders, label: "Orders", to: "/orders" },
          { icon: <FiHeart />, value: stats.wishlist, label: "Saved Items", to: "/wishlist" },
          { icon: <FiUser />, value: "Active", label: "Account Status" },
        ].map((s) => (
          <div key={s.label} className={`border border-mold/10 rounded-organic-sm p-5 flex items-center gap-4 ${s.to ? "hover:border-bronze/30 transition-colors" : ""}`}>
            {s.to ? (
              <Link to={s.to} className="flex items-center gap-4 w-full">
                <span className="w-10 h-10 rounded-full bg-bronze/12 text-bronze-dark flex items-center justify-center">{s.icon}</span>
                <div>
                  <p className="font-display font-bold text-mold text-xl">{s.value}</p>
                  <p className="text-xs text-clay-muted">{s.label}</p>
                </div>
              </Link>
            ) : (
              <>
                <span className="w-10 h-10 rounded-full bg-sage/12 text-sage flex items-center justify-center">{s.icon}</span>
                <div>
                  <p className="font-display font-bold text-mold text-xl">{s.value}</p>
                  <p className="text-xs text-clay-muted">{s.label}</p>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_240px] gap-6">
        <form onSubmit={handleSave} className="card-relief p-7 flex flex-col gap-5">
          <h2 className="font-display font-bold text-base text-mold flex items-center gap-2">
            <FiEdit2 size={14} /> Profile details
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="field-label">Full name</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field-input" />
            </div>
            <div>
              <label className="field-label">Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="field-input" />
            </div>
          </div>
          <div className="hairline" />
          <p className="text-xs font-semibold uppercase tracking-widest text-clay-muted">Shipping address</p>
          <div>
            <label className="field-label">Street address</label>
            <input value={form.address.address} onChange={(e) => setForm({ ...form, address: { ...form.address, address: e.target.value } })} className="field-input" />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="field-label">City</label>
              <input value={form.address.city} onChange={(e) => setForm({ ...form, address: { ...form.address, city: e.target.value } })} className="field-input" />
            </div>
            <div>
              <label className="field-label">Postal code</label>
              <input value={form.address.postalCode} onChange={(e) => setForm({ ...form, address: { ...form.address, postalCode: e.target.value } })} className="field-input" />
            </div>
            <div>
              <label className="field-label">Country</label>
              <input value={form.address.country} onChange={(e) => setForm({ ...form, address: { ...form.address, country: e.target.value } })} className="field-input" />
            </div>
          </div>
          <button type="submit" disabled={saving} className="btn-primary self-start">
            <FiSave size={14} /> {saving ? "Saving..." : saved ? "Saved!" : "Save changes"}
          </button>
        </form>

        <div className="flex flex-col gap-3">
          {[
            { to: "/orders", icon: <FiPackage size={14} />, label: "Order history" },
            { to: "/wishlist", icon: <FiHeart size={14} />, label: "My wishlist" },
            { to: "/shop", icon: <FiUser size={14} />, label: "Continue shopping" },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="flex items-center gap-3 p-4 border border-mold/10 rounded-organic-sm hover:border-bronze/30 hover:bg-plaster-deep/40 transition-colors text-sm text-mold">
              <span className="text-bronze-dark">{l.icon}</span> {l.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
