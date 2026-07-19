import { Link } from "react-router-dom";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import { useWishlist } from "../context/WishlistContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Loader from "../components/Loader.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";

const Wishlist = () => {
  const { wishlist, loading } = useWishlist();

  if (loading) return <Loader fullScreen />;

  return (
    <div className="container-px mx-auto max-w-7xl py-8">
      <Breadcrumb items={[{ label: "My Account", to: "/dashboard" }, { label: "Wishlist" }]} />
      <div className="flex items-center justify-between mt-5 mb-6">
        <h1 className="text-xl font-display font-bold text-mold">
          My Wishlist{" "}
          <span className="text-clay-muted font-normal text-base">
            ({wishlist.length} item{wishlist.length !== 1 ? "s" : ""})
          </span>
        </h1>
        {wishlist.length > 0 && (
          <Link to="/shop" className="text-xs font-medium text-bronze-dark hover:underline">
            Continue shopping
          </Link>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 border border-mold/10 rounded-organic-sm">
          <div className="w-16 h-16 rounded-full bg-plaster-deep flex items-center justify-center mx-auto mb-4">
            <FiHeart className="text-clay-muted" size={24} />
          </div>
          <p className="font-display font-bold text-xl text-mold">Your wishlist is empty</p>
          <p className="text-clay-muted mt-2 text-sm">
            Tap the heart icon on any product to save it here.
          </p>
          <Link to="/shop" className="btn-primary mt-6 inline-flex gap-2">
            <FiShoppingBag size={15} /> Browse products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {wishlist.map((p, i) => (
            <ProductCard key={p._id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
