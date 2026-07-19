import { useSearchParams, Link } from "react-router-dom";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import useProducts from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [input, setInput] = useState(q);

  const { products, loading, total } = useProducts(q ? { keyword: q, limit: 24 } : { limit: 0 });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) setSearchParams({ q: input.trim() });
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-8">
      <Breadcrumb items={[{ label: q ? `Search: "${q}"` : "Search" }]} />

      <div className="mt-5 mb-6">
        <form onSubmit={handleSubmit} className="flex max-w-2xl">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search for wall art, sculptures, decor..."
            className="flex-1 pl-4 pr-3 py-3 text-sm rounded-l-organic-sm bg-plaster-deep border border-r-0 border-mold/15 text-mold focus:bg-plaster focus:border-bronze outline-none transition-colors"
            autoFocus
          />
          <button
            type="submit"
            className="px-6 rounded-r-organic-sm bg-bronze hover:bg-bronze-dark text-bone flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <FiSearch size={16} /> Search
          </button>
        </form>
      </div>

      {!q ? (
        <div className="text-center py-16 border border-mold/10 rounded-organic-sm">
          <FiSearch className="text-4xl text-clay-muted mx-auto mb-4" />
          <p className="text-clay-muted text-sm">Type something above to search the collection.</p>
        </div>
      ) : loading ? (
        <Loader />
      ) : (
        <>
          <p className="text-sm text-clay-muted mb-5">
            {total > 0 ? (
              <><span className="font-semibold text-mold">{total}</span> result{total !== 1 ? "s" : ""} for "<span className="font-semibold text-mold">{q}</span>"</>
            ) : (
              <>No results for "<span className="font-semibold text-mold">{q}</span>"</>
            )}
          </p>

          {products.length === 0 ? (
            <div className="text-center py-16 border border-mold/10 rounded-organic-sm">
              <p className="font-display font-bold text-xl text-mold">Nothing matched that search</p>
              <p className="text-clay-muted mt-2 text-sm">
                Try a different keyword or{" "}
                <Link to="/shop" className="text-bronze-dark hover:underline">browse all products</Link>.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {products.map((p, i) => (
                <ProductCard key={p._id} product={p} index={i} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Search;
