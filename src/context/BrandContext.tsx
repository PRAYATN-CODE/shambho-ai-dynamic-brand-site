"use client";

import { createContext, useContext, ReactNode } from "react";

interface BrandContextType {
  brandName: string;
}

const BrandContext = createContext<BrandContextType | undefined>(undefined);

export function BrandProvider({ children, brandName }: { children: ReactNode; brandName: string }) {
  return (
    <BrandContext.Provider value={{ brandName }}>
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand() {
  const context = useContext(BrandContext);
  if (!context) {
    throw new Error("useBrand must be used within a BrandProvider");
  }
  return context;
}
