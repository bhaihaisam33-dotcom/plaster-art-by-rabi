import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiArrowLeft, FiSave, FiUpload, FiX, FiImage } from "react-icons/fi";
import api from "../../services/api.js";
import Loader from "../../components/Loader.jsx";

const categories = ["wall-art", "sculptures", "decor-pieces", "custom-orders", "miniatures"];

const emptyForm = {
  name: "",
  description: "",
  shortDescription: "",
  price: "",
  discountPrice: "",
  category: "wall-art",
  material: "Premium Plaster of Paris",
  dimensions: "",
  weight: "",
  stock: "",
  tags: "",
  featured: false,
  isNewArrival: false,
};

let nextId = 1;

const AdminProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(emptyForm);
  // Each item is either { id, type: "existing", url } (already on the
  // server) or { id, type: "new", file, previewUrl } (just picked from the
  // device's file explorer / gallery, not uploaded yet)
  const [imageItems, setImageItems] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploadingMsg, setUploadingMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;
    const load = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        const p = data.product;
        setForm({
          name: p.name,
          description: p.description,
          shortDescription: p.shortDescription || "",
          price: p.price,
          discountPrice: p.discountPrice || "",
          category: p.category,
          material: p.material,
          dimensions: p.dimensions || "",
          weight: p.weight || "",
          stock: p.stock,
          tags: (p.tags || []).join(", "),
          featured: p.featured,
          isNewArrival: p.isNewArrival,
        });
        setImageItems((p.images || []).map((url) => ({ id: nextId++, type: "existing", url })));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleFilesSelected = (e) => {
    const files = Array.from(e.target.files || []);
    if (imageItems.length + files.length > 6) {
      setError("You can add up to 6 photos per product.");
      return;
    }
    const newItems = files.map((file) => ({
      id: nextId++,
      type: "new",
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setImageItems((prev) => [...prev, ...newItems]);
    setError("");
    e.target.value = "";
  };

  const removeImage = (itemId) => {
    setImageItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (imageItems.length === 0) {
      setError("Please add at least one photo of the piece.");
      return;
    }

    setSaving(true);
    try {
      const newFiles = imageItems.filter((i) => i.type === "new").map((i) => i.file);
      let uploadedUrls = [];

      if (newFiles.length > 0) {
        setUploadingMsg(`Uploading ${newFiles.length} photo${newFiles.length > 1 ? "s" : ""}...`);
        const formData = new FormData();
        newFiles.forEach((file) => formData.append("images", file));
        const { data } = await api.post("/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        uploadedUrls = data.urls;
      }
      setUploadingMsg("");

      let uploadIndex = 0;
      const finalImages = imageItems.map((item) =>
        item.type === "existing" ? item.url : uploadedUrls[uploadIndex++]
      );

      const payload = {
        ...form,
        price: Number(form.price),
        discountPrice: Number(form.discountPrice) || 0,
        stock: Number(form.stock),
        images: finalImages,
        tags: form.tags.split(",").map((s) => s.trim()).filter(Boolean),
      };

      if (isEdit) {
        await api.put(`/products/${id}`, payload);
      } else {
        await api.post("/products", payload);
      }
      navigate("/admin/products");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
      setUploadingMsg("");
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="max-w-3xl">
      <Link to="/admin/products" className="inline-flex items-center gap-2 text-sm text-clay-muted hover:text-mold mb-4">
        <FiArrowLeft /> Back to products
      </Link>
      <h1 className="text-2xl md:text-3xl font-medium mb-8">{isEdit ? "Edit product" : "Add new product"}</h1>

      <form onSubmit={handleSubmit} className="card-relief p-7 flex flex-col gap-5">
        <div>
          <label className="field-label">Photos (choose from your device — gallery or file explorer)</label>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {imageItems.map((item, i) => (
              <div key={item.id} className="relative aspect-square rounded-organic-sm overflow-hidden border border-mold/15 group">
                <img
                  src={item.type === "existing" ? item.url : item.previewUrl}
                  alt=""
                  className="w-full h-full object-contain bg-plaster-deep"
                />
                {i === 0 && (
                  <span className="absolute bottom-1 left-1 chip bg-ebony/85 text-bone !text-[9px] !px-1.5">Main</span>
                )}
                <button
                  type="button"
                  onClick={() => removeImage(item.id)}
                  className="absolute top-1 right-1 w-6 h-6 rounded-full bg-ebony/80 text-bone flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <FiX size={13} />
                </button>
              </div>
            ))}

            {imageItems.length < 6 && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square rounded-organic-sm border-2 border-dashed border-mold/20 flex flex-col items-center justify-center gap-1.5 text-clay-muted hover:border-bronze hover:text-bronze-dark transition-colors"
              >
                <FiUpload size={18} />
                <span className="text-[10px] font-mono uppercase">Add photo</span>
              </button>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/webp, image/gif"
            multiple
            onChange={handleFilesSelected}
            className="hidden"
          />
          <p className="text-xs text-clay-muted mt-2 flex items-center gap-1.5">
            <FiImage size={12} /> Up to 6 photos, 200MB each. The first photo is used as the main image.
          </p>
        </div>

        <div>
          <label className="field-label">Name</label>
          <input name="name" required value={form.name} onChange={handleChange} className="field-input" />
        </div>

        <div>
          <label className="field-label">Short description (used on listings)</label>
          <input name="shortDescription" value={form.shortDescription} onChange={handleChange} className="field-input" />
        </div>

        <div>
          <label className="field-label">Full description</label>
          <textarea name="description" required rows="4" value={form.description} onChange={handleChange} className="field-textarea" />
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          <div>
            <label className="field-label">Price (PKR)</label>
            <input type="number" name="price" required min="0" value={form.price} onChange={handleChange} className="field-input" />
          </div>
          <div>
            <label className="field-label">Discount price (optional)</label>
            <input type="number" name="discountPrice" min="0" value={form.discountPrice} onChange={handleChange} className="field-input" />
          </div>
          <div>
            <label className="field-label">Stock</label>
            <input type="number" name="stock" required min="0" value={form.stock} onChange={handleChange} className="field-input" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="field-label">Category</label>
            <select name="category" value={form.category} onChange={handleChange} className="field-input">
              {categories.map((c) => (
                <option key={c} value={c}>{c.replace("-", " ")}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label">Material</label>
            <input name="material" value={form.material} onChange={handleChange} className="field-input" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="field-label">Dimensions</label>
            <input name="dimensions" value={form.dimensions} onChange={handleChange} className="field-input" placeholder="30cm x 40cm x 3cm" />
          </div>
          <div>
            <label className="field-label">Weight</label>
            <input name="weight" value={form.weight} onChange={handleChange} className="field-input" placeholder="1.4kg" />
          </div>
        </div>

        <div>
          <label className="field-label">Tags (comma separated)</label>
          <input name="tags" value={form.tags} onChange={handleChange} className="field-input" placeholder="botanical, relief, minimal" />
        </div>

        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 text-sm text-clay-text cursor-pointer">
            <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="accent-bronze w-4 h-4" />
            Featured on homepage
          </label>
          <label className="flex items-center gap-2 text-sm text-clay-text cursor-pointer">
            <input type="checkbox" name="isNewArrival" checked={form.isNewArrival} onChange={handleChange} className="accent-bronze w-4 h-4" />
            Mark as new arrival
          </label>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        {uploadingMsg && <p className="text-sm text-bronze-dark">{uploadingMsg}</p>}

        <div className="flex gap-3 mt-2">
          <button type="submit" disabled={saving} className="btn-primary">
            <FiSave /> {saving ? "Saving..." : isEdit ? "Save changes" : "Create product"}
          </button>
          <Link to="/admin/products" className="btn-outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;
