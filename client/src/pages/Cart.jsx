import { Link, useNavigate } from "react-router-dom";
import { FiMinus, FiPlus, FiTrash2, FiArrowRight, FiShield, FiTruck } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";
import { formatPKR } from "../components/PriceTag.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";

const Cart = () => {
  const { cartItems, updateQty, removeFromCart, itemsPrice, shippingPrice, totalPrice } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    navigate(isAuthenticated ? "/checkout" : "/login", {
      state: { from: { pathname: "/checkout" } },
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="container-px mx-auto max-w-7xl py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-plaster-deep flex items-center justify-center mx-auto mb-5">
          <span className="text-4xl">🛒</span>
        </div>
        <h1 className="font-display font-bold text-2xl text-mold">Your cart is empty</h1>
        <p className="text-clay-muted mt-2 text-sm">Browse the collection and find a piece you love.</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto max-w-7xl py-6">
      <Breadcrumb items={[{ label: "Shopping Cart" }]} />
      <h1 className="mt-4 text-xl font-display font-bold text-mold mb-6">
        Shopping Cart <span className="text-clay-muted font-normal text-base">({cartItems.length} item{cartItems.length > 1 ? "s" : ""})</span>
      </h1>

      <div className="grid lg:grid-cols-[1fr_360px] gap-6">
        {/* Cart items */}
        <div className="flex flex-col gap-3">
          {cartItems.map((item) => (
            <div key={item.product} className="flex gap-4 p-4 bg-plaster-deep/40 border border-mold/10 rounded-organic-sm">
              <Link to={`/product/${item.slug}`} className="w-24 h-24 rounded-organic-sm overflow-hidden bg-plaster shrink-0 border border-mold/10">
                <img src={item.image} alt={item.name} className="w-full h-full object-contain p-1" />
              </Link>

              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.slug}`} className="text-sm font-medium text-mold hover:text-bronze-dark transition-colors line-clamp-2">
                  {item.name}
                </Link>
                <p className="text-xs text-clay-muted mt-1">{formatPKR(item.price)} each</p>

                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center border border-mold/15 rounded-organic-sm overflow-hidden">
                    <button onClick={() => updateQty(item.product, item.qty - 1)} className="px-2.5 py-1.5 hover:bg-mold/8 text-mold">
                      <FiMinus size={12} />
                    </button>
                    <span className="px-3 font-mono text-xs text-mold">{item.qty}</span>
                    <button onClick={() => updateQty(item.product, item.qty + 1)} className="px-2.5 py-1.5 hover:bg-mold/8 text-mold">
                      <FiPlus size={12} />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.product)} className="text-xs text-clay-muted hover:text-red-600 flex items-center gap-1 transition-colors">
                    <FiTrash2 size={13} /> Remove
                  </button>
                </div>
              </div>

              <p className="font-display font-bold text-mold text-sm shrink-0">{formatPKR(item.price * item.qty)}</p>
            </div>
          ))}
        </div>

        {/* Order summary — sticky buy box */}
        <div>
          <div className="card-relief p-5 sticky top-24">
            <h3 className="font-display font-bold text-base text-mold mb-4">Order Summary</h3>

            <div className="flex flex-col gap-2.5 text-sm">
              <div className="flex justify-between text-clay-text">
                <span>Subtotal ({cartItems.length} item{cartItems.length > 1 ? "s" : ""})</span>
                <span>{formatPKR(itemsPrice)}</span>
              </div>
              <div className="flex justify-between text-clay-text">
                <span>Delivery</span>
                <span className={shippingPrice === 0 ? "text-sage font-medium" : ""}>
                  {shippingPrice === 0 ? "FREE" : formatPKR(shippingPrice)}
                </span>
              </div>
              {shippingPrice > 0 && (
                <p className="text-xs text-bronze-dark bg-bronze/8 rounded-md px-2.5 py-2">
                  Add {formatPKR(5000 - itemsPrice)} more for free delivery
                </p>
              )}
            </div>

            <div className="hairline my-4" />

            <div className="flex justify-between font-display font-bold text-lg text-mold mb-5">
              <span>Total</span>
              <span>{formatPKR(totalPrice)}</span>
            </div>

            <button onClick={handleCheckout} className="btn-primary w-full text-sm">
              Proceed to checkout <FiArrowRight size={15} />
            </button>
            <Link to="/shop" className="block text-center text-xs text-clay-muted mt-3 hover:text-mold transition-colors">
              Continue Shopping
            </Link>

            <div className="mt-4 pt-4 border-t border-mold/10 flex flex-col gap-2">
              <p className="flex items-center gap-2 text-xs text-clay-muted"><FiShield size={12} className="text-sage shrink-0" /> Secure checkout</p>
              <p className="flex items-center gap-2 text-xs text-clay-muted"><FiTruck size={12} className="text-sage shrink-0" /> Cash on delivery available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
