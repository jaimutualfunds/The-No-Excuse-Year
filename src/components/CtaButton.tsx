"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useSiteConfig } from "./SiteConfigContext";

interface CtaButtonProps {
  label?: string;
  showPrice?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function CtaButton({
  label = "GET THIS EBOOK",
  showPrice = false,
  size = "lg",
  className = "",
}: CtaButtonProps) {
  const product = useSiteConfig();

  const sizeStyles =
    size === "sm"
      ? "px-4 py-2.5 text-xs sm:text-sm"
      : size === "md"
      ? "px-6 py-3.5 text-sm sm:text-base"
      : "px-8 py-4 text-base sm:text-lg";

  return (
    <button
      type="button"
      className={`group relative inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F5A500] font-display font-extrabold tracking-wide text-[#14223F] shadow-[0_12px_28px_-8px_rgba(245,165,0,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFBA26] hover:shadow-[0_18px_36px_-8px_rgba(245,165,0,0.72)] active:translate-y-0 active:scale-[0.98] cursor-pointer ${sizeStyles} ${className}`}
    >
      <span>{label}</span>
      {showPrice && (
        <span className="rounded-md bg-[#14223F]/10 px-2 py-0.5 text-sm font-bold text-[#14223F]">
          {product.formattedPrice}
        </span>
      )}
      <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
    </button>
  );
}
