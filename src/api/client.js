// Talks to the nuvira-server Express + MongoDB Atlas backend.
// Set VITE_API_URL in a .env file at the project root if your backend isn't
// running on http://localhost:5000 (e.g. VITE_API_URL=https://your-api.onrender.com/api).

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Mongo documents come back with `_id`; the rest of this app expects `.id`
// everywhere (it grew up on a local-storage version with string ids), so we
// normalize every response before handing it back to the app.
function normalize(obj) {
  if (Array.isArray(obj)) return obj.map(normalize);
  if (obj && typeof obj === "object") {
    const out = { ...obj };
    if (out._id && !out.id) out.id = out._id;
    for (const key of Object.keys(out)) {
      if (key !== "_id" && out[key] && typeof out[key] === "object") {
        out[key] = normalize(out[key]);
      }
    }
    return out;
  }
  return obj;
}

function getToken(role) {
  return localStorage.getItem(role === "admin" ? "nuvira_admin_token" : "nuvira_user_token");
}

async function request(path, { method = "GET", body, auth } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken(auth);
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // no JSON body (e.g. empty response)
  }

  if (!res.ok) {
    const message = data?.error || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return normalize(data);
}

export const api = {
  // --- products ---
  getProducts: () => request("/products"),
  getProduct: (id) => request(`/products/${id}`),
  createProduct: (product) => request("/products", { method: "POST", body: product, auth: "admin" }),
  updateProduct: (id, updates) => request(`/products/${id}`, { method: "PUT", body: updates, auth: "admin" }),
  deleteProduct: (id) => request(`/products/${id}`, { method: "DELETE", auth: "admin" }),
  addReview: (productId, review) => request(`/products/${productId}/reviews`, { method: "POST", body: review, auth: "user" }),
  deleteReview: (productId, reviewIndex) => request(`/products/${productId}/reviews/${reviewIndex}`, { method: "DELETE", auth: "admin" }),

  // --- offers ---
  getOffers: () => request("/offers"),
  createOffer: (offer) => request("/offers", { method: "POST", body: offer, auth: "admin" }),
  updateOffer: (id, updates) => request(`/offers/${id}`, { method: "PUT", body: updates, auth: "admin" }),
  deleteOffer: (id) => request(`/offers/${id}`, { method: "DELETE", auth: "admin" }),

  // --- auth ---
  signup: (payload) => request("/auth/signup", { method: "POST", body: payload }),
  login: (payload) => request("/auth/login", { method: "POST", body: payload }),
  adminLogin: (payload) => request("/auth/admin-login", { method: "POST", body: payload }),

  // --- orders ---
  placeOrder: (order) => request("/orders", { method: "POST", body: order, auth: "user" }),
  getMyOrders: () => request("/orders/mine", { auth: "user" }),
  getAllOrders: () => request("/orders", { auth: "admin" }),
  updateOrderStatus: (id, status) => request(`/orders/${id}/status`, { method: "PUT", body: { status }, auth: "admin" }),
};

export { getToken };
