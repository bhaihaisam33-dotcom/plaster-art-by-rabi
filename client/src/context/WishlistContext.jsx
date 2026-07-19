import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../services/api.js";
import { useAuth } from "./AuthContext.jsx";

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist([]);
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.get("/wishlist");
      setWishlist(data.wishlist);
    } catch {
      // silently ignore - user may not be logged in yet
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const isInWishlist = (productId) => wishlist.some((p) => p._id === productId);

  const toggleWishlist = async (product) => {
    if (!isAuthenticated) return false;
    if (isInWishlist(product._id)) {
      const { data } = await api.delete(`/wishlist/${product._id}`);
      setWishlist(data.wishlist);
    } else {
      const { data } = await api.post(`/wishlist/${product._id}`);
      setWishlist(data.wishlist);
    }
    return true;
  };

  return (
    <WishlistContext.Provider
      value={{ wishlist, loading, isInWishlist, toggleWishlist, refetch: fetchWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
