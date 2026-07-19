import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSliders, FiX } from "react-icons/fi";
import useProducts from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";

const categoryOptions = [
  { value: "all", label: "All pieces" },
  { value: "wall-art", label: "Wall Art" },
  { value: "sculptures", label: "Sculptures" },
  { value: "decor-pieces", label: "Decor Pieces" },
  { value: "custom-orders", label: "Custom Orders" },
  { value: "miniatures", label: "Miniatures" },
];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "newest";
  const page = Number(searchParams.get("page") || 1);
  const featured = searchParams.get("featured") === "true";
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");

  const params = useMemo(
    () => ({
      category,
      sort,
      page,
      limit: 12,
      ...(maxPrice ? { maxPrice } : {}),
      ...(featured ? { featured: true } : {}),
    }),
    [category, sort, page, maxPrice, featured]
  );

  const { products, pages, total, loading } = useProducts(params);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    setSearchParams(next);
  };

  const Filters = () => (
    <div className="flex flex-col gap-8">
      <div>
        <h4 className="field-label">Category</h4>
        <div className="flex flex-col gap-1">
          {categoryOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateParam("category", opt.value === "all" ? "" : opt.value)}
              className={`text-left text-sm px-3 py-2 rounded-organic-sm transition-colors ${
                category === opt.value ? "bg-mold text-plaster" : "hover:bg-mold/10 text-clay-text"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="field-label">Max price (PKR)</h4>
        <input
          type="range"
          min="1000"
          max="15000"
          step="500"
          value={maxPrice || 15000}
          onChange={(e) => {
            setMaxPrice(e.target.value);
            updateParam("maxPrice", e.target.value);
          }}
          className="w-full accent-bronze"
        />
        <p className="text-xs text-clay-muted mt-1 font-mono">Up to Rs. {maxPrice || "15,000"}</p>
      </div>
    </div>
  );

  return (
    <div className="container-px mx-auto max-w-7xl py-8">
      <Breadcrumb items={[{ label: "Shop" }]} />
      <div className="h-4" />
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
        <div>
          <span className="eyebrow">{total} pieces available</span>
          <h1 className="mt-3 text-3xl md:text-4xl font-medium">Shop the collection</h1>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={sort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="field-input !w-auto py-2.5 text-sm"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <button
            onClick={() => setFiltersOpen(true)}
            className="lg:hidden btn-outline btn-sm"
          >
            <FiSliders /> Filters
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[230px_1fr] gap-10">
        <aside className="hidden lg:block">
          <Filters />
        </aside>

        {filtersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-ebony/40" onClick={() => setFiltersOpen(false)} />
            <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-plaster p-6 overflow-y-auto animate-fade-in">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg">Filters</h3>
                <button onClick={() => setFiltersOpen(false)}><FiX size={20} /></button>
              </div>
              <Filters />
            </div>
          </div>
        )}

        <div>
          {loading ? (
            <Loader />
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-display text-xl text-mold">No pieces match these filters</p>
              <p className="text-clay-muted mt-2 text-sm">Try widening your price range or category.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                {products.map((p, i) => (
                  <ProductCard key={p._id} product={p} index={i} />
                ))}
              </div>

              {pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  {Array.from({ length: pages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => updateParam("page", String(i + 1))}
                      className={`w-9 h-9 rounded-full font-mono text-xs transition-colors ${
                        page === i + 1 ? "bg-mold text-plaster" : "hover:bg-mold/10 text-clay-text"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
