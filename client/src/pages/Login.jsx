import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FiLock, FiMail } from "react-icons/fi";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || "/dashboard";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(redirectTo, { replace: true });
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
          <h1 className="text-2xl font-display font-bold text-mold">Sign in to your account</h1>
          <p className="text-sm text-clay-muted mt-1">Don't have an account? <Link to="/register" className="text-bronze-dark font-medium hover:underline">Create one</Link></p>
        </div>

        <div className="card-relief p-7">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="field-label flex items-center gap-1.5"><FiMail size={11} /> Email address</label>
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field-input" placeholder="you@example.com" />
            </div>
            <div>
              <label className="field-label flex items-center gap-1.5"><FiLock size={11} /> Password</label>
              <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="field-input" placeholder="••••••••" />
            </div>
            {error && (
              <div className="bg-red-500/8 border border-red-500/20 rounded-organic-sm px-3 py-2.5">
                <p className="text-xs text-red-600">{error}</p>
              </div>
            )}
            <button type="submit" disabled={loading} className="btn-primary mt-1">
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-clay-muted mt-5">
          By signing in, you agree to our terms & conditions.
        </p>
      </div>
    </div>
  );
};

export default Login;
