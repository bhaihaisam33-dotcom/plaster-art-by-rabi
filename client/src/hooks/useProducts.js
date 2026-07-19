import { useState, useEffect } from "react";
import api from "../services/api.js";

// Generic hook to fetch products with query params, refetches when params change
const useProducts = (params = {}) => {
  const [products, setProducts] = useState([]);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const serializedParams = JSON.stringify(params);

  useEffect(() => {
    let active = true;
    const fetchProducts = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/products", { params: JSON.parse(serializedParams) });
        if (active) {
          setProducts(data.products);
          setPages(data.pages);
          setTotal(data.total);
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchProducts();
    return () => {
      active = false;
    };
  }, [serializedParams]);

  return { products, pages, total, loading, error };
};

export default useProducts;
