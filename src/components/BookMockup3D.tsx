"use client";

import React, { useState } from "react";

interface BookMockup3DProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  interactiveTilt?: boolean;
  showFloatingBadges?: boolean;
  bookRef?: React.Ref<HTMLDivElement>;
}

export function BookMockup3D({
  size = "lg",
  className = "",
  interactiveTilt = true,
  showFloatingBadges = false,
  bookRef,
}: BookMockup3DProps) {
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0 });

  const dimensions =
    size === "sm"
      ? { w: "w-[210px] sm:w-[230px]", h: "h-[296px] sm:h-[324px]", thickness: 24 }
      : size === "md"
      ? { w: "w-[248px] sm:w-[280px]", h: "h-[350px] sm:h-[395px]", thickness: 30 }
      : { w: "w-[264px] sm:w-[310px] xl:w-[336px]", h: "h-[372px] sm:h-[438px] xl:h-[474px]", thickness: 34 };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setHoverTilt({
      rx: -ny * 10,
      ry: nx * 14,
    });
  };

  const handleMouseLeave = () => {
    if (!interactiveTilt) return;
    setHoverTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      className={`perspective-stage relative select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient soft spotlight glow behind book */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(245,165,0,0.20),rgba(20,34,63,0.08)_55%,transparent_72%)] blur-2xl"
      />

      {/* Animated 3D Book Assembly */}
      <div
        ref={bookRef}
        className={`preserve-3d relative mx-auto ${dimensions.w} ${dimensions.h} transition-transform duration-300 ease-out`}
        style={{
          transform: `rotateX(${5 + hoverTilt.rx}deg) rotateY(${-18 + hoverTilt.ry}deg)`,
        }}
      >
        {/* Floor contact shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 left-4 right-2 h-10 rounded-[100%] bg-[#0A1326]/45 blur-xl"
          style={{ transform: "rotateX(82deg) translateZ(-28px)" }}
        />

        {/* Back cover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-r-md bg-[#0E1930] shadow-2xl"
          style={{ transform: `translateZ(-${dimensions.thickness}px)` }}
        />

        {/* Page block — Right edge (thickness) */}
        <div
          aria-hidden="true"
          className="book-pages-edge absolute top-[6px] bottom-[6px] right-0 border-y border-[#d6ccb4]"
          style={{
            width: `${dimensions.thickness}px`,
            transformOrigin: "right center",
            transform: `translateX(-2px) rotateY(90deg)`,
          }}
        />

        {/* Page block — Bottom edge */}
        <div
          aria-hidden="true"
          className="book-pages-bottom absolute left-[8px] right-[4px] bottom-0 border-r border-[#d6ccb4]"
          style={{
            height: `${dimensions.thickness}px`,
            transformOrigin: "bottom center",
            transform: `translateY(-2px) rotateX(-90deg)`,
          }}
        />

        {/* Hardcover Spine (Left edge) */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-0 flex flex-col justify-between overflow-hidden rounded-l-sm bg-gradient-to-r from-[#0B1428] via-[#17284B] to-[#111E39] py-6 shadow-inner"
          style={{
            width: `${dimensions.thickness}px`,
            transformOrigin: "left center",
            transform: "rotateY(-90deg)",
          }}
        >
          <div className="mx-auto h-8 w-1 rounded-full bg-[#F5A500]/90" />
          <div className="flex flex-1 items-center justify-center">
            <span
              className="font-display whitespace-nowrap text-[9px] font-bold tracking-[0.26em] text-white/85 uppercase"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              THE NO EXCUSES YEAR
            </span>
          </div>
          <div className="h-[3px] w-full bg-[#F5A500]" />
        </div>

        {/* Front Cover — Faithful to Page 1 of The_No_Excuses_Year.pdf */}
        <div
          className="book-cover-grain absolute inset-0 flex flex-col justify-between overflow-hidden rounded-r-lg rounded-l-[3px] border border-white/10 bg-[#14223F] shadow-[0_28px_60px_-14px_rgba(10,19,38,0.62)]"
          style={{ transform: "translateZ(0px)" }}
        >
          {/* Hardcover hinge crease */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-4 bg-gradient-to-r from-black/40 via-white/10 to-transparent"
          />

          {/* Top section */}
          <div className="relative z-10 px-6 pt-8 sm:px-8 sm:pt-10">
            <p className="font-display text-[8px] font-semibold tracking-[0.16em] text-[#97ACD2] uppercase sm:text-[9.5px]">
              A PRACTICAL GUIDE TO FINISHING WHAT YOU START
            </p>

            {/* Golden accent bar from PDF cover */}
            <div className="mt-4 h-[4px] w-10 bg-[#F5A500] sm:mt-5 sm:h-[5px] sm:w-12" />

            {/* Main Cover Title */}
            <div className="font-display mt-5 leading-[0.98] font-extrabold tracking-tight sm:mt-7">
              <span className="block text-[26px] text-white sm:text-[34px] xl:text-[38px]">
                THE NO
              </span>
              <span className="block text-[26px] text-white sm:text-[34px] xl:text-[38px]">
                EXCUSES
              </span>
              <span className="block text-[26px] text-[#F5A500] sm:text-[34px] xl:text-[38px]">
                YEAR
              </span>
            </div>
          </div>

          {/* Lower third divider & tagline */}
          <div className="relative z-10 pb-6 sm:pb-8">
            <div className="h-[3px] w-full bg-[#F5A500]" />
            <div className="px-6 pt-3.5 sm:px-8 sm:pt-4">
              <p className="text-[10.5px] leading-snug font-medium text-white/95 sm:text-[12px]">
                12 Resolutions. 12 Research-Backed Plans.
                <br />
                Zero Excuses.
              </p>
              <p className="mt-6 text-[6.8px] leading-relaxed font-medium tracking-wide text-[#9FB1D1] sm:mt-8 sm:text-[7.5px]">
                Exercise | Food | Weight | Money | Debt | Mind | Sleep | Habits | Skills | Career | People | Focus
              </p>
            </div>
          </div>

          {/* Subtle diagonal hardcover gloss reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.12)_0%,transparent_38%,transparent_72%,rgba(255,255,255,0.04)_100%)]"
          />
        </div>
      </div>

      {/* Optional subtle floating metadata chips around Hero mockup */}
      {showFloatingBadges && (
        <>
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center gap-2 rounded-xl border border-[#14223F]/10 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-md absolute -top-5 -left-4 lg:-left-10 z-20"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5A500]" />
            <span className="text-xs font-semibold text-[#14223F]">
              12 Actionable Plans
            </span>
          </div>
          <div
            aria-hidden="true"
            className="hidden sm:flex items-center gap-2 rounded-xl border border-[#F5A500]/30 bg-[#14223F] px-3.5 py-2 text-white shadow-lg absolute -bottom-5 right-0 lg:-right-8 z-20"
          >
            <span className="text-xs font-semibold text-[#F5A500]">
              PDF eBook
            </span>
            <span className="text-xs text-white/80">• Instant Download</span>
          </div>
        </>
      )}
    </div>
  );
}
