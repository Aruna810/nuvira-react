import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client";

const CartContext = createContext(null);

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function isNetworkError(err) {
  return err instanceof TypeError || /fetch|network/i.test(err.message || "");
}

export function CartProvider({ children }) {
  // Cart and wishlist are per-browser, so they stay in localStorage
  // regardless of whether the backend is running.
  const [cart, setCart] = useState(() => loadJSON("nuvira_cart", []));
  const [wishlist, setWishlist] = useState(() => loadJSON("nuvira_wishlist", []));
  const [orders, setOrders] = useState(() => loadJSON("nuvira_orders", []));

  useEffect(() => localStorage.setItem("nuvira_cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("nuvira_wishlist", JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem("nuvira_orders", JSON.stringify(orders)), [orders]);

  function addToCart(id, qty = 1) {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id);
      if (existing) return prev.map((c) => (c.id === id ? { ...c, qty: c.qty + qty } : c));
      return [...prev, { id, qty }];
    });
  }

  function updateQty(id, delta) {
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c)));
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function toggleWishlist(id) {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]));
  }

  // order = { items, subtotal, shipping, total, customerName, customerEmail, address }
  async function placeOrder(order) {
    try {
      const apiOrder = await api.placeOrder({
        items: order.items.map((i) => ({ productId: i.id, name: i.name, price: i.price, qty: i.qty })),
        total: order.total,
        customer: {
          name: order.customerName,
          email: order.customerEmail,
          address: order.address,
        },
      });
      const merged = { ...order, id: apiOrder.id, status: apiOrder.status, date: apiOrder.createdAt };
      setOrders((prev) => [merged, ...prev]);
      clearCart();
      return merged;
    } catch (err) {
      if (!isNetworkError(err)) throw err; // real validation error — let the UI show it
      console.warn("Backend not reachable, recording order locally instead:", err.message);
    }

    // local fallback
    const newOrder = {
      id: "ORD" + Date.now(),
      status: "Placed",
      date: new Date().toISOString(),
      ...order,
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  }

  async function updateOrderStatus(orderId, status) {
    try {
      await api.updateOrderStatus(orderId, status);
    } catch (err) {
      if (!isNetworkError(err)) throw err;
    }
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        orders,
        cartCount,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        placeOrder,
        updateOrderStatus,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
