import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FiHeart, FiMinus, FiPlus, FiCheck, FiTruck, FiShield, FiRefreshCw } from "react-icons/fi";
import { FaHeart, FaWhatsapp } from "react-icons/fa";
import api from "../services/api.js";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { openWhatsApp } from "../utils/whatsapp.js";
import Rating from "../components/Rating.jsx";
import { formatPKR } from "../components/PriceTag.jsx";
import Loader from "../components/Loader.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import useProducts from "../hooks/useProducts.js";
import ProductCard from "../components/ProductCard.jsx";

const categoryLabels = {
  "wall-art": "Wall Art",
  sculptures: "Sculptures",
  "decor-pieces": "Decor Pieces",
  "custom-orders": "Custom Orders",
  miniatures: "Miniatures",
};

// Amazon/Daraz-style product page: a vertical thumbnail rail next to the
// main image, and a separate "buy box" card on the right (price, stock,
// quantity, actions, delivery info) — replacing the previous two-column
// "boutique" layout where info sat directly beside the gallery.
const ProductDetails = () => {
  const { idOrSlug } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [reviewMsg, setReviewMsg] = useState("");

  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get(`/products/${idOrSlug}`);
        setProduct(data.product);
        setActiveImage(0);
        setQty(1);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [idOrSlug]);

  const { products: related } = useProducts(
    product ? { category: product.category, limit: 5 } : { limit: 0 }
  );

  if (loading) return <Loader fullScreen />;
  if (error || !product) {
    return (
      <div className="container-px mx-auto max-w-7xl py-24 text-center">
        <p className="font-display text-2xl text-mold">Piece not found</p>
        <p className="text-clay-muted mt-2">{error || "This product may have been removed."}</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Back to shop</Link>
      </div>
    );
  }

  const inWishlist = isAuthenticated && isInWishlist(product._id);
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate(isAuthenticated ? "/checkout" : "/login", {
      state: { from: { pathname: "/checkout" } },
    });
  };

  const handleOrderOnWhatsApp = () => {
    const price = hasDiscount ? product.discountPrice : product.price;
    const message = `Hi! I'd like to order:\n\n*${product.name}*\nQty: ${qty}\nPrice: Rs. ${price} each\nLink: ${window.location.href}\n\nPlease confirm availability and how to proceed.`;
    openWhatsApp(message);
  };

  const handleWishlist = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    toggleWishlist(product);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    try {
      await api.post(`/products/${product._id}/reviews`, reviewForm);
      setReviewMsg("Thank you — your review has been added!");
      const { data } = await api.get(`/products/${idOrSlug}`);
      setProduct(data.product);
      setReviewForm({ rating: 5, comment: "" });
    } catch (err) {
      setReviewMsg(err.message);
    }
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-6">
      <Breadcrumb
        items={[
          { label: categoryLabels[product.category] || product.category, to: `/shop?category=${product.category}` },
          { label: product.name },
        ]}
      />

      <div className="mt-5 grid lg:grid-cols-[80px_1fr_380px] gap-5">
        {/* Vertical thumbnail rail */}
        {product.images.length > 1 && (
          <div className="hidden lg:flex flex-col gap-2.5 order-1">
            {product.images.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`w-[72px] h-[72px] rounded-organic-sm overflow-hidden border-2 transition-colors bg-plaster-deep shrink-0 ${
                  activeImage === i ? "border-bronze" : "border-mold/10 hover:border-mold/25"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        )}

        {/* Main image */}
        <div className="order-2">
          <div className="rounded-organic overflow-hidden border border-mold/10 aspect-square bg-plaster-deep">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              className="w-full h-full object-contain animate-fade-in"
              key={activeImage}
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex lg:hidden gap-2.5 mt-3 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 rounded-organic-sm overflow-hidden border-2 transition-colors bg-plaster-deep shrink-0 ${
                    activeImage === i ? "border-bronze" : "border-mold/10"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}

          <div className="mt-6">
            <h1 className="text-xl md:text-2xl font-display font-bold text-mold">{product.name}</h1>
            <div className="flex items-center gap-3 mt-2">
              <Rating value={product.rating} count={product.numReviews} />
              <span className="text-xs text-clay-muted">·</span>
              <span className="text-xs text-bronze-dark font-medium">{categoryLabels[product.category]}</span>
            </div>

            <p className="mt-5 text-sm text-clay-text/85 leading-relaxed">{product.description}</p>

            <div className="grid grid-cols-2 gap-3 mt-5 text-sm">
              <div className="bg-plaster-deep/60 rounded-organic-sm p-3 border border-mold/8">
                <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Material</p>
                <p className="text-mold mt-0.5 text-sm">{product.material}</p>
              </div>
              {product.dimensions && (
                <div className="bg-plaster-deep/60 rounded-organic-sm p-3 border border-mold/8">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-clay-muted">Dimensions</p>
                  <p className="text-mold mt-0.5 text-sm">{product.dimensions}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Buy box */}
        <div className="order-3">
          <div className="card-relief p-5 lg:sticky lg:top-24">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-mold text-2xl">
                {formatPKR(hasDiscount ? product.discountPrice : product.price)}
              </span>
              {hasDiscount && (
                <>
                  <span className="font-mono text-sm text-clay-muted line-through">{formatPKR(product.price)}</span>
                  <span className="text-xs font-bold text-bronze-dark">-{discountPct}%</span>
                </>
              )}
            </div>

            <p className={`mt-2 text-sm font-medium ${product.stock > 0 ? "text-sage" : "text-red-600"}`}>
              {product.stock > 0 ? `In Stock (${product.stock} available)` : "Out of Stock"}
            </p>

            <div className="hairline my-4" />

            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-clay-text">Quantity</span>
              <div className="flex items-center border border-mold/15 rounded-organic-sm overflow-hidden">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-mold/10">
                  <FiMinus size={13} />
                </button>
                <span className="px-4 font-mono text-sm">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="px-3 py-2 hover:bg-mold/10">
                  <FiPlus size={13} />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="btn-primary w-full disabled:opacity-40"
              >
                Buy now
              </button>
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="btn-outline w-full disabled:opacity-40"
              >
                {added ? <><FiCheck /> Added to cart</> : product.stock <= 0 ? "Out of stock" : "Add to cart"}
              </button>
              <button
                onClick={handleOrderOnWhatsApp}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-organic-sm border border-[#25D366]/40 text-[#1f9e54] dark:text-[#3ddc84] text-sm font-medium hover:bg-[#25D366]/10 transition-colors"
              >
                <FaWhatsapp size={17} /> Order via WhatsApp
              </button>
              <button
                onClick={handleWishlist}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-clay-text hover:text-bronze-dark transition-colors"
              >
                {inWishlist ? <FaHeart className="text-bronze" /> : <FiHeart />}
                {inWishlist ? "Saved to wishlist" : "Add to wishlist"}
              </button>
            </div>

            <div className="hairline my-4" />

            <div className="flex flex-col gap-3 text-xs text-clay-text">
              <div className="flex items-center gap-2.5">
                <FiTruck className="text-bronze-dark shrink-0" />
                <span>Nationwide delivery, 4-7 business days</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiShield className="text-bronze-dark shrink-0" />
                <span>Cash on delivery available</span>
              </div>
              <div className="flex items-center gap-2.5">
                <FiRefreshCw className="text-bronze-dark shrink-0" />
                <span>Handcrafted — slight variation is normal</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-16 grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <div>
          <h2 className="text-xl font-display font-bold text-mold mb-5">Customer reviews</h2>
          {product.reviews.length === 0 ? (
            <p className="text-clay-muted text-sm">No reviews yet — be the first to share your thoughts.</p>
          ) : (
            <div className="flex flex-col gap-4">
              {product.reviews.map((r, i) => (
                <div key={i} className="border border-mold/10 rounded-organic-sm p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-mold text-sm">{r.name}</p>
                    <Rating value={r.rating} size="text-xs" />
                  </div>
                  <p className="text-sm text-clay-text/80">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-relief p-6">
          <h3 className="font-display font-bold text-base mb-4">Write a review</h3>
          <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
            <div>
              <label className="field-label">Your rating</label>
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                className="field-input"
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{n} star{n > 1 ? "s" : ""}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Comment</label>
              <textarea
                required
                rows="4"
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="field-textarea"
                placeholder="Share how the piece looks and feels in person..."
              />
            </div>
            {reviewMsg && <p className="text-sm text-bronze-dark">{reviewMsg}</p>}
            <button type="submit" className="btn-primary self-start">Submit review</button>
          </form>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-display font-bold text-mold mb-5">You may also like</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {related.filter((p) => p._id !== product._id).slice(0, 5).map((p, i) => (
              <div key={p._id} className="w-[160px] sm:w-[180px] shrink-0">
                <ProductCard product={p} index={i} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
