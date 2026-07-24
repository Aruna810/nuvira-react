import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api/client";

const AuthContext = createContext(null);

// Demo admin credentials — only used in local-fallback mode when the
// backend isn't reachable. Once nuvira-server + Atlas is running, real
// admin credentials come from the server's .env (ADMIN_EMAIL / ADMIN_PASSWORD).
const ADMIN_EMAIL = "admin@nuvira.com";
const ADMIN_PASSWORD = "admin123";

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

// A network-level failure (server not running, wrong URL, CORS, offline)
// vs. a legitimate "wrong password" style error from the API.
function isNetworkError(err) {
  return err instanceof TypeError || /fetch|network/i.test(err.message || "");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadJSON("nuvira_user", null));
  const [admin, setAdmin] = useState(() => loadJSON("nuvira_admin", null));

  useEffect(() => {
    if (user) localStorage.setItem("nuvira_user", JSON.stringify(user));
    else localStorage.removeItem("nuvira_user");
  }, [user]);

  useEffect(() => {
    if (admin) localStorage.setItem("nuvira_admin", JSON.stringify(admin));
    else localStorage.removeItem("nuvira_admin");
  }, [admin]);

  // --- customer auth ---
  async function login(email, password) {
    try {
      const { token, user: apiUser } = await api.login({ email, password });
      localStorage.setItem("nuvira_user_token", token);
      setUser(apiUser);
      return { ok: true };
    } catch (err) {
      if (!isNetworkError(err)) return { ok: false, error: err.message };
      console.warn("Backend not reachable, using local mock login instead.");
    }

    // local fallback (no backend running yet)
    if (email.trim().toLowerCase() === ADMIN_EMAIL) {
      return { ok: false, error: "That's the admin email — head to the admin portal to log in instead.", isAdminEmail: true };
    }
    if (!email.includes("@") || password.length < 6) {
      return { ok: false, error: "Enter a valid email and a password of at least 6 characters." };
    }
    const name = email.split("@")[0].replace(/[._]/g, " ");
    setUser({ name, email });
    return { ok: true };
  }

  async function signup(name, email, password, confirm) {
    try {
      const { token, user: apiUser } = await api.signup({ name, email, password, confirm });
      localStorage.setItem("nuvira_user_token", token);
      setUser(apiUser);
      return { ok: true };
    } catch (err) {
      if (!isNetworkError(err)) return { ok: false, error: err.message };
      console.warn("Backend not reachable, using local mock signup instead.");
    }

    // local fallback
    if (!name.trim()) return { ok: false, error: "Enter your name." };
    if (!email.includes("@")) return { ok: false, error: "Enter a valid email." };
    if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
    if (password !== confirm) return { ok: false, error: "Passwords do not match." };
    setUser({ name, email });
    return { ok: true };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("nuvira_user_token");
  }

  // --- admin auth ---
  async function adminLogin(email, password) {
    try {
      const { token, admin: apiAdmin } = await api.adminLogin({ email, password });
      localStorage.setItem("nuvira_admin_token", token);
      setAdmin(apiAdmin);
      return { ok: true };
    } catch (err) {
      if (!isNetworkError(err)) return { ok: false, error: err.message };
      console.warn("Backend not reachable, using local mock admin login instead.");
    }

    // local fallback
    if (email !== ADMIN_EMAIL || password !== ADMIN_PASSWORD) {
      return { ok: false, error: "Incorrect admin email or password." };
    }
    setAdmin({ email });
    return { ok: true };
  }

  function adminLogout() {
    setAdmin(null);
    localStorage.removeItem("nuvira_admin_token");
  }

  return (
    <AuthContext.Provider
      value={{ user, admin, login, signup, logout, adminLogin, adminLogout, ADMIN_EMAIL }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
