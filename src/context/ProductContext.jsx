import { createContext, useContext, useEffect, useState } from "react";
import PRODUCTS from "../data/products";
import { api } from "../api/client";

const ProductContext = createContext(null);

// Bump this whenever the shape of PRODUCTS changes (new fields like brand/
// offer). Old localStorage data with an outdated version is discarded so
// the app doesn't crash trying to read fields that don't exist yet.
const SCHEMA_VERSION = "3";

function loadLocalProducts() {
  try {
    const storedVersion = localStorage.getItem("nuvira_products_version");
    if (storedVersion !== SCHEMA_VERSION) return PRODUCTS;
    const raw = localStorage.getItem("nuvira_products");
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Could not read stored products", e);
  }
  return PRODUCTS;
}

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(loadLocalProducts);
  const [usingApi, setUsingApi] = useState(false);
  const [loading, setLoading] = useState(true);

  // Try the real backend first. If it's not reachable (not running yet,
  // wrong URL, Atlas not configured, etc.) fall back to local storage so
  // the site still works while you're setting things up.
  useEffect(() => {
    let cancelled = false;
    api
      .getProducts()
      .then((data) => {
        if (cancelled) return;
        setProducts(data);
        setUsingApi(true);
      })
      .catch((err) => {
        console.warn("Backend not reachable, using local product data instead:", err.message);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  // Only persist to localStorage when we're in local-fallback mode — once
  // the API is live, the API is the source of truth.
  useEffect(() => {
    if (usingApi) return;
    localStorage.setItem("nuvira_products", JSON.stringify(products));
    localStorage.setItem("nuvira_products_version", SCHEMA_VERSION);
  }, [products, usingApi]);

  async function addProduct(product) {
    if (usingApi) {
      const created = await api.createProduct(product);
      setProducts((prev) => [created, ...prev]);
      return created.id;
    }
    const id = "p" + Date.now();
    setProducts((prev) => [{ id, reviews: [], ...product }, ...prev]);
    return id;
  }

  async function editProduct(id, updates) {
    if (usingApi) {
      const updated = await api.updateProduct(id, updates);
      setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
      return;
    }
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }

  async function deleteProduct(id) {
    if (usingApi) {
      await api.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      return;
    }
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  async function addReview(productId, review) {
    if (usingApi) {
      const updated = await api.addReview(productId, review);
      setProducts((prev) => prev.map((p) => (p.id === productId ? updated : p)));
      return;
    }
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? { ...p, reviews: [...p.reviews, { id: p.reviews.length + 1, ...review }] }
          : p
      )
    );
  }

  return (
    <ProductContext.Provider value={{ products, loading, usingApi, addProduct, editProduct, deleteProduct, addReview }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
}
