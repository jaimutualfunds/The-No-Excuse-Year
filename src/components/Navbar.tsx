"use client";

import React, { useEffect, useState } from "react";
import { CtaButton } from "./CtaButton";
import { useSiteConfig } from "./SiteConfigContext";

export function Navbar() {
  const product = useSiteConfig();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
            : "bg-white/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#14223F] font-display text-xs font-black text-[#F5A500] shadow-sm">
              NE
            </span>
            <div>
              <span className="font-display block text-sm font-extrabold tracking-tight text-[#14223F] sm:text-base">
                THE NO EXCUSES YEAR
              </span>
              <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
                12 Resolutions • 12 Plans
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-sm font-semibold text-[#182033]/80 lg:flex"
          >
            <a href="#chapters" className="transition hover:text-[#14223F]">
              12 Plans
            </a>
            <a href="#roadmap" className="transition hover:text-[#14223F]">
              Roadmap
            </a>
            <a href="#preview" className="transition hover:text-[#14223F]">
              Look Inside
            </a>
            <a href="#faq" className="transition hover:text-[#14223F]">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-bold text-[#14223F] sm:inline-block">
              {product.formattedPrice}
            </span>
            <CtaButton label="GET THIS EBOOK" size="sm" />
          </div>
        </div>
      </header>

      {/* Mobile Sticky Bottom Purchase Bar */}
      <div
        className={`fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(20,34,63,0.12)] backdrop-blur-md transition-transform duration-300 md:hidden ${
          scrolled ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-xs font-bold text-[#14223F]">
              The No Excuses Year
            </p>
            <p className="text-xs font-semibold text-slate-600">
              PDF eBook • {product.formattedPrice}
            </p>
          </div>
          <CtaButton label="GET THIS EBOOK" size="sm" className="shrink-0" />
        </div>
      </div>
    </>
  );
}
