import { createContext, useContext, useEffect, useState } from "react";
import OFFERS from "../data/offers";
import { api } from "../api/client";

const OffersContext = createContext(null);
const SCHEMA_VERSION = "2";

function loadLocalOffers() {
  try {
    const storedVersion = localStorage.getItem("nuvira_offers_version");
    if (storedVersion !== SCHEMA_VERSION) return OFFERS;
    const raw = localStorage.getItem("nuvira_offers");
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Could not read stored offers", e);
  }
  return OFFERS;
}

export function OffersProvider({ children }) {
  const [offers, setOffers] = useState(loadLocalOffers);
  const [usingApi, setUsingApi] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api
      .getOffers()
      .then((data) => {
        if (cancelled) return;
        setOffers(data);
        setUsingApi(true);
      })
      .catch((err) => {
        console.warn("Backend not reachable, using local offer data instead:", err.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (usingApi) return;
    localStorage.setItem("nuvira_offers", JSON.stringify(offers));
    localStorage.setItem("nuvira_offers_version", SCHEMA_VERSION);
  }, [offers, usingApi]);

  async function addOffer(offer) {
    if (usingApi) {
      const created = await api.createOffer(offer);
      setOffers((prev) => [created, ...prev]);
      return;
    }
    const id = "o" + Date.now();
    setOffers((prev) => [{ id, ...offer }, ...prev]);
  }

  async function editOffer(id, updates) {
    if (usingApi) {
      const updated = await api.updateOffer(id, updates);
      setOffers((prev) => prev.map((o) => (o.id === id ? updated : o)));
      return;
    }
    setOffers((prev) => prev.map((o) => (o.id === id ? { ...o, ...updates } : o)));
  }

  async function deleteOffer(id) {
    if (usingApi) {
      await api.deleteOffer(id);
    }
    setOffers((prev) => prev.filter((o) => o.id !== id));
  }

  return (
    <OffersContext.Provider value={{ offers, usingApi, addOffer, editOffer, deleteOffer }}>
      {children}
    </OffersContext.Provider>
  );
}

export function useOffers() {
  const ctx = useContext(OffersContext);
  if (!ctx) throw new Error("useOffers must be used within OffersProvider");
  return ctx;
}
