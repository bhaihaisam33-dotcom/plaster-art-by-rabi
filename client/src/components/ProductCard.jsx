import { Link, useNavigate } from "react-router-dom";
import { FiHeart } from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { formatPKR } from "./PriceTag.jsx";

// A dense, marketplace-style product tile (Daraz/Amazon pattern): square
// image, discount ribbon, small title, star rating + review count inline,
// bold price with strikethrough original, and compact always-visible
// Add to Cart / Buy Now actions — replaces the previous boutique card that
// only revealed actions on hover.
const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const navigate = useNavigate();

  const inWishlist = isAuthenticated && isInWishlist(product._id);
  const outOfStock = product.stock <= 0;
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleWishlist = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    toggleWishlist(product);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1);
    navigate(isAuthenticated ? "/checkout" : "/login", {
      state: { from: { pathname: "/checkout" } },
    });
  };

  return (
    <Link
      to={`/product/${product.slug}`}
      className="group bg-plaster-deep/60 border border-mold/10 rounded-organic-sm overflow-hidden flex flex-col hover:shadow-relief hover:-translate-y-0.5 hover:border-bronze/25 transition-all duration-300 animate-fade-up"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="relative aspect-square overflow-hidden bg-plaster">
        <img
          src={product.images?.[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
        />

        {hasDiscount && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-bronze text-bone">
            -{discountPct}%
          </span>
        )}
        {product.isNewArrival && !hasDiscount && (
          <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-sage text-bone">
            NEW
          </span>
        )}

        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-plaster/90 shadow-relief-sm flex items-center justify-center text-mold hover:scale-110 transition-transform duration-200"
        >
          {inWishlist ? <FaHeart className="text-bronze text-xs" /> : <FiHeart size={13} />}
        </button>

        {outOfStock && (
          <div className="absolute inset-0 bg-plaster/70 flex items-center justify-center">
            <span className="px-2.5 py-1 rounded text-[11px] font-semibold bg-mold text-plaster">
              Out of stock
            </span>
          </div>
        )}
      </div>

      <div className="p-2.5 flex flex-col gap-1 flex-1">
        <h3 className="text-xs leading-snug text-clay-text line-clamp-2 min-h-[2.2em]">
          {product.name}
        </h3>

        {product.numReviews > 0 && (
          <div className="flex items-center gap-1">
            <FaStar className="text-bronze" size={10} />
            <span className="text-[11px] text-clay-muted">
              {product.rating.toFixed(1)} ({product.numReviews})
            </span>
          </div>
        )}

        <div className="flex items-baseline gap-1.5 mt-0.5">
          <span className="font-display font-bold text-mold text-sm">
            {formatPKR(hasDiscount ? product.discountPrice : product.price)}
          </span>
          {hasDiscount && (
            <span className="font-mono text-[10px] text-clay-muted line-through">
              {formatPKR(product.price)}
            </span>
          )}
        </div>

        <div className="flex gap-1.5 mt-auto pt-2">
          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            className="flex-1 py-1.5 rounded-md border border-mold/15 text-[11px] font-semibold text-mold hover:border-bronze hover:text-bronze-dark transition-colors disabled:opacity-40"
          >
            Add
          </button>
          <button
            onClick={handleBuyNow}
            disabled={outOfStock}
            className="flex-1 py-1.5 rounded-md bg-bronze text-bone text-[11px] font-semibold hover:bg-bronze-dark transition-colors disabled:opacity-40"
          >
            Buy now
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
