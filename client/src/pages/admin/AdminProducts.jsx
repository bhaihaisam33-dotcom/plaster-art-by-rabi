import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from "react-icons/fi";
import api from "../../services/api.js";
import { formatPKR } from "../../components/PriceTag.jsx";
import Loader from "../../components/Loader.jsx";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/products", { params: { limit: 100, sort: "newest" } });
      setProducts(data.products);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this piece permanently? This cannot be undone.")) return;
    setDeletingId(id);
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const filtered = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  if (loading) return <Loader fullScreen />;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="eyebrow">{products.length} pieces in catalog</span>
          <h1 className="mt-3 text-2xl md:text-3xl font-medium">Products</h1>
        </div>
        <Link to="/admin/products/new" className="btn-primary">
          <FiPlus /> Add product
        </Link>
      </div>

      <div className="relative max-w-sm mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="field-input pl-10"
        />
        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-clay-muted" />
      </div>

      <div className="card-relief overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-mold/10 text-left">
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Product</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Category</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Price</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Stock</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted">Status</th>
                <th className="p-4 font-mono text-[10px] uppercase tracking-wider text-clay-muted text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p._id} className="border-b border-mold/5 last:border-0 hover:bg-mold/5">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={p.images?.[0]} alt={p.name} className="w-12 h-12 rounded-organic-sm object-contain bg-plaster-deep shrink-0" />
                      <span className="text-mold line-clamp-1 max-w-[220px]">{p.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-clay-text capitalize">{p.category.replace("-", " ")}</td>
                  <td className="p-4">
                    <span className="text-mold">{formatPKR(p.discountPrice > 0 ? p.discountPrice : p.price)}</span>
                    {p.discountPrice > 0 && (
                      <span className="block text-xs text-clay-muted line-through">{formatPKR(p.price)}</span>
                    )}
                  </td>
                  <td className="p-4">
                    <span className={p.stock <= 5 ? "text-red-600 font-medium" : "text-clay-text"}>{p.stock}</span>
                  </td>
                  <td className="p-4">
                    {p.featured && <span className="chip bg-bronze/15 text-bronze-dark mr-1">Featured</span>}
                    {p.stock <= 0 && <span className="chip bg-red-500/10 text-red-600">Sold out</span>}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={`/admin/products/${p._id}/edit`} className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-mold/10 text-mold">
                        <FiEdit2 size={14} />
                      </Link>
                      <button
                        onClick={() => handleDelete(p._id)}
                        disabled={deletingId === p._id}
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-500/10 text-red-600 disabled:opacity-40"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-clay-muted py-12 text-sm">No products match that search.</p>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
