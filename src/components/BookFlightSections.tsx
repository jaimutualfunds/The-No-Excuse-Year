"use client";

import React from "react";
import { CheckCircle2, XCircle, ArrowDownRight } from "lucide-react";
import { BookMockup3D } from "./BookMockup3D";
import { CtaButton } from "./CtaButton";
import { PAIN_POINTS } from "@/data/ebookData";

export function BookFlightSections() {
  return (
    <div id="book-flight-zone" className="relative overflow-x-clip">
      {/* ========================================================
          DESKTOP PERSISTENT SCROLL-LINKED 3D BOOK CORRIDOR
          Moves vertically with scroll across Sections 1 -> 2 -> 3
          ======================================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-full lg:block"
      >
        <div className="mx-auto grid h-full max-w-7xl grid-cols-12 px-8">
          <div className="col-span-7" />
          <div className="relative col-span-5 flex justify-center pt-16">
            <div
              id="floating-book-carrier"
              className="pointer-events-auto h-fit will-change-transform"
            >
              <BookMockup3D
                size="lg"
                showFloatingBadges={true}
                interactiveTilt={true}
                bookRef={(el) => {
                  // Attach deterministic ID for GSAP ScrollTrigger 3D rotation
                  if (el) el.id = "floating-book-3d";
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          SECTION 1: HERO SECTION
          ======================================================== */}
      <section
        id="hero"
        className="relative bg-gradient-to-b from-white via-[#FFFBF2] to-[#FFF6E2]/55 pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative z-10 lg:col-span-7">
            <div
              data-jelly
              data-jelly-strength="0.65"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5A500]/40 bg-[#FFF6E2] px-4 py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-[#F5A500]" />
              <span className="font-display text-[11px] font-bold tracking-[0.16em] text-[#14223F] uppercase sm:text-xs">
                THE ULTIMATE PERSONAL GROWTH PLAYBOOK.
              </span>
            </div>

            <h1
              data-jelly
              data-jelly-strength="1.25"
              className="font-display mt-6 text-4xl leading-[1.08] font-black tracking-tight text-[#14223F] sm:text-5xl xl:text-[3.5rem]"
            >
              Stop Making Promises.{" "}
              <span className="relative inline-block text-[#14223F]">
                Start Following a{" "}
                <span className="underline decoration-[#F5A500] decoration-4 underline-offset-6">
                  Plan.
                </span>
              </span>
            </h1>

            <p
              data-jelly
              data-jelly-strength="0.9"
              className="font-display mt-5 text-lg font-bold text-[#14223F]/90 sm:text-xl"
            >
              12 Resolutions. 12 Research-Backed Plans. One Practical Roadmap to Make This Your Most Productive Year Yet.
            </p>

            <p
              data-jelly
              data-jelly-strength="0.55"
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#182033]/80 sm:text-lg"
            >
              You already know what you want to change. The problem isn&apos;t ambition. It&apos;s staying consistent when motivation disappears.{" "}
              <strong className="font-semibold text-[#14223F]">The No Excuses Year</strong> gives you practical, research-backed systems to help you build better habits, improve your health, manage your money, grow your career, and take control of your life.
            </p>

            <ul
              data-jelly
              data-jelly-strength="0.75"
              className="mt-6 space-y-3"
            >
              {[
                "12 essential areas of life covered.",
                "Practical action plans you can start immediately.",
                "A complete 12-month roadmap to keep you consistent.",
              ].map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 text-sm font-semibold text-[#14223F] sm:text-base">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F5A500]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start gap-3">
              <CtaButton label="GET THIS EBOOK" showPrice={true} size="lg" />
              <p className="text-xs font-medium tracking-wide text-slate-600 sm:text-sm">
                Instant Digital Access | PDF eBook | Secure Checkout
              </p>
            </div>
          </div>

          {/* Mobile / Tablet Hero Book Mockup */}
          <div className="flex justify-center py-4 lg:hidden">
            <BookMockup3D size="md" showFloatingBadges={true} interactiveTilt={false} />
          </div>

          {/* Desktop spacer for the persistent book corridor */}
          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
        </div>
      </section>

      {/* ========================================================
          SECTION 2: THE PROBLEM / PAIN POINT
          ======================================================== */}
      <section
        id="problem"
        className="relative bg-white py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div data-fly="up">
              <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
                Why Good Intentions Fade by February
              </span>
              <h2
                data-jelly
                data-jelly-strength="1.15"
                className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl"
              >
                Another Year. The Same Old Promises?
              </h2>
            </div>

            <div data-fly-group className="mt-8 space-y-3.5">
              {PAIN_POINTS.map((pain, idx) => (
                <div
                  key={pain}
                  data-fly-card
                  data-jelly
                  data-jelly-strength={String(0.55 + idx * 0.12)}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200/90 bg-[#F3F4F6]/70 px-5 py-4 transition hover:border-[#14223F]/25 hover:bg-white hover:shadow-md"
                >
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#14223F]/75" />
                  <p className="text-base font-medium text-[#182033] sm:text-lg">
                    {pain}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-fly="left"
              data-jelly
              data-jelly-strength="1.05"
              className="mt-8 rounded-2xl border-l-4 border-[#F5A500] bg-[#14223F] p-6 text-white shadow-xl sm:p-8"
            >
              <p className="font-display text-xl leading-snug font-extrabold sm:text-2xl">
                Maybe you don&apos;t need more motivation.{" "}
                <span className="text-[#F5A500]">
                  Maybe you need a better system.
                </span>
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-300 uppercase">
                <ArrowDownRight className="h-4 w-4 text-[#F5A500]" />
                <span>In a study of 1,066 resolvers, success came down to design—not willpower.</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
        </div>
      </section>

      {/* ========================================================
          SECTION 3: INTRODUCING THE EBOOK
          ======================================================== */}
      <section
        id="introducing"
        className="relative bg-[#FFF6E2]/65 py-20 sm:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div data-fly="up">
              <span className="font-display text-xs font-bold tracking-[0.18em] text-[#14223F]/70 uppercase">
                A Practical Guide to Finishing What You Start
              </span>
              <h2
                data-jelly
                data-jelly-strength="1.3"
                className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl lg:text-[2.65rem]"
              >
                Introducing: The No Excuses Year
              </h2>
            </div>

            <div
              data-fly="up"
              data-fly-delay="0.1"
              className="mt-6 space-y-4 text-base leading-relaxed text-[#182033]/85 sm:text-lg"
            >
              <p data-jelly data-jelly-strength="0.75">
                This is not another book filled with empty motivational quotes.
              </p>
              <p data-jelly data-jelly-strength="0.9">
                It is a practical guide designed to turn twelve common life resolutions into actionable plans that can survive real-world challenges—tired evenings, busy schedules, and bad weeks.
              </p>
            </div>

            <div
              data-fly="zoom"
              data-jelly
              data-jelly-strength="1.05"
              className="mt-7 rounded-2xl border border-[#F5A500]/50 bg-white px-6 py-5 shadow-sm"
            >
              <p className="font-display text-lg font-extrabold tracking-tight text-[#14223F] sm:text-xl">
                12 Resolutions. 12 Research-Backed Plans.{" "}
                <span className="text-[#F5A500]">Zero Excuses.</span>
              </p>
            </div>

            {/* Mobile Book Mockup */}
            <div className="my-10 flex justify-center lg:hidden">
              <BookMockup3D size="sm" interactiveTilt={false} />
            </div>

            <div className="mt-8">
              <CtaButton label="GET THIS EBOOK" showPrice={true} size="lg" />
            </div>
          </div>

          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
