import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext.jsx";

const AdminLogin = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || "/admin";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      if (user.role !== "admin") {
        logout();
        setError("This account does not have admin access.");
        return;
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-plaster px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="w-12 h-12 rounded-organic-sm bg-ebony flex items-center justify-center mx-auto mb-4">
            <FiLock className="text-bone" />
          </span>
          <span className="eyebrow justify-center">Restricted area</span>
          <h1 className="mt-3 text-2xl font-medium">Admin sign in</h1>
          <p className="text-sm text-clay-muted mt-1">Plaster Art by Rabi — studio management</p>
        </div>

        <form onSubmit={handleSubmit} className="card-relief p-7 flex flex-col gap-5">
          <div>
            <label className="field-label">Admin email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="field-input"
              placeholder="you@studio.com"
            />
          </div>
          <div>
            <label className="field-label">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="field-input"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary mt-1">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-center text-xs text-clay-muted mt-6">
          Not the studio owner? <a href="/" className="text-bronze-dark underline">Return to the shop</a>
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
