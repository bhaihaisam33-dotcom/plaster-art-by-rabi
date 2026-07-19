import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiTruck, FiShield, FiRefreshCw, FiPhoneCall } from "react-icons/fi";
import useProducts from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";

// Marketplace-style homepage structure (Daraz/Amazon pattern): a promo
// banner strip, a row of circular category icons, then several dense
// horizontal-scroll product rails each with a "See all" link — replacing
// the previous single-hero "boutique" layout.
const Home = () => {
  const { products: featured, loading: loadingFeatured } = useProducts({ featured: true, limit: 10 });
  const { products: newArrivals, loading: loadingNew } = useProducts({ sort: "newest", limit: 10 });
  const { products: bestValue, loading: loadingValue } = useProducts({ sort: "price-asc", limit: 10 });

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const { data } = await api.get("/categories");
        setCategories(data.categories);
      } finally {
        setLoadingCategories(false);
      }
    };
    loadCategories();
  }, []);

  const ProductRail = ({ title, subtitle, products, loading, seeAllHref }) => (
    <section className="py-8 border-b border-mold/8">
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="text-lg md:text-xl font-display font-bold text-mold">{title}</h2>
            {subtitle && <p className="text-xs text-clay-muted mt-0.5">{subtitle}</p>}
          </div>
          <Link
            to={seeAllHref}
            className="flex items-center gap-1 text-xs font-semibold text-bronze-dark hover:gap-1.5 transition-all shrink-0"
          >
            See all <FiArrowRight size={12} />
          </Link>
        </div>

        {loading ? (
          <div className="flex gap-3 overflow-x-hidden">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="skeleton w-[160px] sm:w-[180px] aspect-square shrink-0" />
            ))}
          </div>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 snap-x scrollbar-thin">
            {products.map((p, i) => (
              <div key={p._id} className="w-[150px] sm:w-[180px] shrink-0 snap-start">
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );

  return (
    <div>
      {/* ---------------- PROMO BANNER STRIP ---------------- */}
      <section className="bg-ebony">
        <div className="container-px mx-auto max-w-7xl grid lg:grid-cols-[1.6fr_1fr] gap-4 py-4">
          <div className="relative rounded-organic overflow-hidden min-h-[220px] sm:min-h-[300px] flex items-center">
            <img
              src="https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1200&q=80"
              alt="Plaster Art by Rabi"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ebony/90 via-ebony/50 to-transparent" />
            <div className="relative z-10 p-6 sm:p-10 max-w-md">
              <span className="inline-block px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-bronze text-bone mb-3">
                New collection
              </span>
              <h1 className="text-2xl sm:text-4xl font-display font-bold text-bone leading-tight">
                Handcrafted Plaster Art, Made to Order
              </h1>
              <p className="mt-3 text-sm text-bone/75 max-w-sm">
                Wall reliefs, sculptures & custom casts — every piece poured and finished by hand.
              </p>
              <Link to="/shop" className="btn-bronze btn-sm mt-5">
                Shop now <FiArrowRight />
              </Link>
            </div>
          </div>

          <div className="grid grid-rows-2 gap-4">
            <Link to="/shop?category=custom-orders" className="relative rounded-organic overflow-hidden min-h-[100px] flex items-end">
              <img src="https://images.unsplash.com/photo-1605369429669-440f7df02fc1?w=700&q=80" alt="Custom orders" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ebony/85 to-transparent" />
              <p className="relative z-10 p-4 font-display font-semibold text-bone text-sm">Custom Orders →</p>
            </Link>
            <Link to="/shop?sort=newest" className="relative rounded-organic overflow-hidden min-h-[100px] flex items-end">
              <img src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=700&q=80" alt="New arrivals" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ebony/85 to-transparent" />
              <p className="relative z-10 p-4 font-display font-semibold text-bone text-sm">New Arrivals →</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- TRUST STRIP ---------------- */}
      <section className="bg-plaster-deep/40 border-b border-mold/8">
        <div className="container-px mx-auto max-w-7xl py-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: <FiTruck />, label: "Nationwide delivery", sub: "4-7 business days" },
            { icon: <FiShield />, label: "Secure checkout", sub: "Cash on delivery available" },
            { icon: <FiRefreshCw />, label: "Made to order", sub: "Custom pieces welcome" },
            { icon: <FiPhoneCall />, label: "Order on WhatsApp", sub: "0326 7498636" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-bronze/12 text-bronze-dark flex items-center justify-center shrink-0 text-sm">
                {item.icon}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-mold truncate">{item.label}</p>
                <p className="text-[10px] text-clay-muted truncate">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- CATEGORY ICON ROW ---------------- */}
      <section className="py-7 border-b border-mold/8">
        <div className="container-px mx-auto max-w-7xl">
          <h2 className="text-lg font-display font-bold text-mold mb-4">Shop by Category</h2>

          {loadingCategories ? (
            <div className="flex gap-5 overflow-x-auto">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                  <div className="skeleton w-20 h-20 rounded-full" />
                  <div className="skeleton w-16 h-3" />
                </div>
              ))}
            </div>
          ) : categories.length === 0 ? (
            <p className="text-sm text-clay-muted">No categories yet — add some from Admin Panel → Categories.</p>
          ) : (
            <div className="flex gap-5 sm:gap-7 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <Link key={cat._id} to={`/shop?category=${cat.key}`} className="flex flex-col items-center gap-2 shrink-0 group">
                  <span className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-mold/10 group-hover:border-bronze transition-colors">
                    <img src={cat.image} alt={cat.label} className="w-full h-full object-cover" />
                  </span>
                  <span className="text-xs font-medium text-clay-text text-center max-w-[90px] line-clamp-1">
                    {cat.label}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------- PRODUCT RAILS ---------------- */}
      <ProductRail
        title="Featured Pieces"
        subtitle="Studio favourites, hand-picked"
        products={featured}
        loading={loadingFeatured}
        seeAllHref="/shop?featured=true"
      />
      <ProductRail
        title="New Arrivals"
        subtitle="Fresh from the studio"
        products={newArrivals}
        loading={loadingNew}
        seeAllHref="/shop?sort=newest"
      />
      <ProductRail
        title="Best Value"
        subtitle="Great pieces, friendly prices"
        products={bestValue}
        loading={loadingValue}
        seeAllHref="/shop?sort=price-asc"
      />

      {/* ---------------- CUSTOM ORDER CTA ---------------- */}
      <section className="py-10">
        <div className="container-px mx-auto max-w-7xl">
          <div className="relative rounded-organic overflow-hidden bg-mold p-8 sm:p-12 text-center">
            <h2 className="text-xl sm:text-3xl font-display font-bold text-plaster max-w-xl mx-auto">
              Want something made just for you?
            </h2>
            <p className="mt-3 text-sm text-plaster/70 max-w-md mx-auto">
              We take a limited number of custom commissions each month — family hand casts, bespoke reliefs and more.
            </p>
            <Link to="/contact" className="btn-bronze mt-6">
              Start a custom order
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
