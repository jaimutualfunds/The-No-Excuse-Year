"use client";

import React, { createContext, useContext } from "react";
import type { PublicProductInfo } from "@/lib/config";

const SiteConfigContext = createContext<PublicProductInfo | null>(null);

export function SiteConfigProvider({
  product,
  children,
}: {
  product: PublicProductInfo;
  children: React.ReactNode;
}) {
  return (
    <SiteConfigContext.Provider value={product}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig(): PublicProductInfo {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error("useSiteConfig must be used inside SiteConfigProvider");
  }
  return ctx;
}
