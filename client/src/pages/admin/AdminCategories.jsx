import { useState, useEffect, useRef } from "react";
import { FiUpload, FiSave, FiTrash2, FiEdit2, FiX, FiEye, FiEyeOff } from "react-icons/fi";
import api from "../../services/api.js";
import Loader from "../../components/Loader.jsx";

const categoryKeys = [
  { value: "wall-art", label: "Wall Art" },
  { value: "sculptures", label: "Sculptures" },
  { value: "decor-pieces", label: "Decor Pieces" },
  { value: "custom-orders", label: "Custom Orders" },
  { value: "miniatures", label: "Miniatures" },
];

const emptyForm = { key: "wall-art", label: "", description: "", displayOrder: 0, isActive: true };

// Manages the photo tiles shown in the homepage "Browse by form" section.
// Every image here is uploaded straight from the admin's device (gallery /
// file explorer) — there is no code-level URL to edit anymore.
const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/admin/categories");
      setCategories(data.categories);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const usedKeys = categories.filter((c) => c._id !== editingId).map((c) => c.key);
  const availableKeys = categoryKeys.filter(
    (k) => !usedKeys.includes(k.value) || (editingId && form.key === k.value)
  );

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setPreviewUrl("");
    setError("");
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setForm({
      key: cat.key,
      label: cat.label,
      description: cat.description || "",
      displayOrder: cat.displayOrder,
      isActive: cat.isActive,
    });
    setPreviewUrl(cat.image);
    setImageFile(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleFileSelected = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.label.trim()) {
      setError("Please give this tile a label (e.g. \"Wall Art\").");
      return;
    }
    if (!editingId && !imageFile) {
      setError("Please choose a photo for this tile.");
      return;
    }

    setSaving(true);
    try {
      let imageUrl = previewUrl;

      if (imageFile) {
        const formData = new FormData();
        formData.append("images", imageFile);
        const { data } = await api.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        imageUrl = data.urls[0];
      }

      const payload = { ...form, image: imageUrl };

      if (editingId) {
        await api.put(`/admin/categories/${editingId}`, payload);
      } else {
        await api.post("/admin/categories", payload);
      }

      resetForm();
      fetchCategories();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this tile from the homepage?")) return;
    try {
      await api.delete(`/admin/categories/${id}`);
      fetchCategories();
    } catch (err) {
      alert(err.message);
    }
  };

  const toggleActive = async (cat) => {
    try {
      await api.put(`/admin/categories/${cat._id}`, { isActive: !cat.isActive });
      fetchCategories();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div>
      <span className="eyebrow">Homepage "Browse by form" tiles</span>
      <h1 className="mt-3 text-2xl md:text-3xl font-medium mb-2">Categories</h1>
      <p className="text-sm text-clay-muted mb-8">
        These photos appear on the homepage. Upload a real photo from your device — no code or links needed.
      </p>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        <div className="flex flex-col gap-4">
          {categories.length === 0 ? (
            <div className="card-relief p-10 text-center text-clay-muted">
              No tiles yet — add your first one using the form.
            </div>
          ) : (
            categories.map((cat) => (
              <div key={cat._id} className="card-relief p-4 flex items-center gap-4">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-20 h-20 rounded-organic-sm object-cover shrink-0 bg-plaster-deep"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-mold font-medium">{cat.label}</p>
                  <p className="text-xs text-clay-muted">{cat.description || "—"}</p>
                  <p className="font-mono text-[10px] text-clay-muted mt-1 uppercase">
                    {cat.key} · order {cat.displayOrder}
                  </p>
                </div>
                <button
                  onClick={() => toggleActive(cat)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    cat.isActive ? "text-sage hover:bg-sage/10" : "text-clay-muted hover:bg-mold/10"
                  }`}
                  title={cat.isActive ? "Visible on homepage" : "Hidden from homepage"}
                >
                  {cat.isActive ? <FiEye size={16} /> : <FiEyeOff size={16} />}
                </button>
                <button
                  onClick={() => startEdit(cat)}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-mold/10 text-mold shrink-0"
                >
                  <FiEdit2 size={14} />
                </button>
                <button
                  onClick={() => handleDelete(cat._id)}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-red-500/10 text-red-600 shrink-0"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSubmit} className="card-relief p-6 h-fit sticky top-24">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-lg">{editingId ? "Edit tile" : "Add new tile"}</h3>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs font-mono uppercase text-clay-muted hover:text-mold">
                Cancel
              </button>
            )}
          </div>

          <div className="mb-5">
            {previewUrl ? (
              <div className="relative aspect-[4/3] rounded-organic-sm overflow-hidden border border-mold/15 group">
                <img src={previewUrl} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    setImageFile(null);
                    setPreviewUrl("");
                  }}
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-ebony/80 text-bone flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <FiX size={14} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full aspect-[4/3] rounded-organic-sm border-2 border-dashed border-mold/20 flex flex-col items-center justify-center gap-2 text-clay-muted hover:border-bronze hover:text-bronze-dark transition-colors"
              >
                <FiUpload size={20} />
                <span className="text-xs font-mono uppercase">Choose photo from gallery</span>
              </button>
            )}
            {previewUrl && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-mono uppercase text-bronze-dark mt-2"
              >
                Change photo
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp, image/gif"
              onChange={handleFileSelected}
              className="hidden"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <label className="field-label">Links to category</label>
              <select name="key" value={form.key} onChange={handleChange} className="field-input">
                {availableKeys.map((k) => (
                  <option key={k.value} value={k.value}>{k.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Tile title</label>
              <input name="label" required value={form.label} onChange={handleChange} className="field-input" placeholder="Wall Art" />
            </div>
            <div>
              <label className="field-label">Subtitle (optional)</label>
              <input name="description" value={form.description} onChange={handleChange} className="field-input" placeholder="Reliefs & panels" />
            </div>
            <div>
              <label className="field-label">Display order</label>
              <input type="number" name="displayOrder" value={form.displayOrder} onChange={handleChange} className="field-input" />
            </div>
            <label className="flex items-center gap-2 text-sm text-clay-text cursor-pointer">
              <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} className="accent-bronze w-4 h-4" />
              Visible on homepage
            </label>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button type="submit" disabled={saving} className="btn-primary mt-1">
              <FiSave /> {saving ? "Saving..." : editingId ? "Save changes" : "Add tile"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminCategories;
