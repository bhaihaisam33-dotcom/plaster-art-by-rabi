import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) { setError("Passwords do not match"); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center container-px py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-7">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
            <span className="w-10 h-10 rounded-organic-sm bg-bronze flex items-center justify-center">
              <span className="w-4 h-4 rounded-full bg-bone" />
            </span>
            <span className="font-display font-bold text-mold text-lg">Plaster Art by Rabi</span>
          </Link>
          <h1 className="text-2xl font-display font-bold text-mold">Create your account</h1>
          <p className="text-sm text-clay-muted mt-1">Already have an account? <Link to="/login" className="text-bronze-dark font-medium hover:underline">Sign in</Link></p>
        </div>

        <div className="card-relief p-7">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="field-label">Full name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field-input" placeholder="Your full name" />
            </div>
            <div>
              <label className="field-label">Email address</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field-input" placeholder="you@example.com" />
            </div>
            <div>
              <label className="field-label">Phone number</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="field-input" placeholder="03xx xxxxxxx" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="field-label">Password</label>
                <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="field-input" placeholder="••••••••" />
              </div>
              <div>
                <label className="field-label">Confirm</label>
                <input type="password" required value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} className="field-input" placeholder="••••••••" />
              </div>
            </div>
            {error && (
              <div className="bg-red-500/8 border border-red-500/20 rounded-organic-sm px-3 py-2.5">
                <p className="text-xs text-red-600">{error}</p>
              </div>
            )}
            <button type="submit" disabled={loading} className="btn-primary mt-1">
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
