"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { sellers } from "@/data/sellers";
import type { Seller } from "@/types";

interface SellerContextValue {
  currentSeller: Seller;
  setCurrentSellerId: (id: string) => void;
}

const SellerContext = createContext<SellerContextValue | null>(null);

export function SellerProvider({ children }: { children: React.ReactNode }) {
  const [sellerId, setSellerId] = useState(sellers[0].id);

  useEffect(() => {
    const stored = localStorage.getItem("sellerPanelSellerId");
    if (stored && sellers.find((s) => s.id === stored)) setSellerId(stored);
  }, []);

  function setCurrentSellerId(id: string) {
    setSellerId(id);
    localStorage.setItem("sellerPanelSellerId", id);
  }

  const currentSeller = sellers.find((s) => s.id === sellerId) ?? sellers[0];

  return (
    <SellerContext.Provider value={{ currentSeller, setCurrentSellerId }}>
      {children}
    </SellerContext.Provider>
  );
}

export function useSeller() {
  const ctx = useContext(SellerContext);
  if (!ctx) throw new Error("useSeller must be inside SellerProvider");
  return ctx;
}
