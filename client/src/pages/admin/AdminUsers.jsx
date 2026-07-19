import { useState, useEffect } from "react";
import { FiShield } from "react-icons/fi";
import api from "../../services/api.js";
import Loader from "../../components/Loader.jsx";

// Read-only on purpose: there is intentionally no "make admin" action
// anywhere in this UI. The only admin account is the one created by the
// backend seed script, which keeps admin access to a single, trusted login.
const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get("/admin/users");
        setUsers(data.users);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Loader fullScreen />;

  return (
    <div>
      <span className="eyebrow">{users.length} registered accounts</span>
      <h1 className="mt-3 text-2xl md:text-3xl font-medium mb-2">Customers</h1>
      <p className="text-sm text-clay-muted mb-8 flex items-center gap-2">
        <FiShield className="text-bronze-dark" /> Read-only — there is no option here to grant admin access to anyone.
      </p>

      <div className="card-relief overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-mold/10 text-left">
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Name</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Email</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Phone</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Role</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Joined</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b border-mold/5 last:border-0 hover:bg-mold/5">
                  <td className="p-4 text-mold">{u.name}</td>
                  <td className="p-4 text-clay-text">{u.email}</td>
                  <td className="p-4 text-clay-text">{u.phone || "—"}</td>
                  <td className="p-4">
                    <span className={`chip ${u.role === "admin" ? "bg-bronze/15 text-bronze-dark" : "bg-mold/10 text-clay-text"}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="p-4 text-clay-text">
                    {new Date(u.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
