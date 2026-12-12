"use client";

import React from "react";
import {
  Dumbbell,
  Salad,
  Scale,
  PiggyBank,
  CreditCard,
  Smile,
  Moon,
  ShieldCheck,
  BookOpen,
  Briefcase,
  Users,
  Focus,
  Layers,
} from "lucide-react";
import { CHAPTERS, CHAPTER_ANATOMY, ChapterItem } from "@/data/ebookData";

const ICON_MAP: Record<ChapterItem["iconName"], React.ComponentType<{ className?: string }>> = {
  Dumbbell,
  Salad,
  Scale,
  PiggyBank,
  CreditCard,
  Smile,
  Moon,
  ShieldCheck,
  BookOpen,
  Briefcase,
  Users,
  Focus,
};

export function ChaptersAndAnatomy() {
  return (
    <>
      {/* ========================================================
          SECTION 4: WHAT YOU WILL DISCOVER (12 CHAPTERS)
          ======================================================== */}
      <section id="chapters" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-fly="up" className="mx-auto max-w-3xl text-center">
            <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
              What You Will Discover
            </span>
            <h2
              data-jelly
              data-jelly-strength="0.95"
              className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl lg:text-[2.6rem]"
            >
              12 Areas of Your Life. One Practical Plan for Each.
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Every chapter transforms a common resolution into concrete daily actions, if-then rules, and a single weekly scorecard.
            </p>
          </div>

          <div
            data-fly-group
            className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {CHAPTERS.map((ch) => {
              const Icon = ICON_MAP[ch.iconName];
              return (
                <article
                  key={ch.number}
                  data-fly-card
                  className="group perspective-stage relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F5A500]/60 hover:shadow-[0_20px_40px_-16px_rgba(20,34,63,0.18)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#14223F] text-[#F5A500] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-2xl font-black text-[#14223F]/15 transition-colors group-hover:text-[#F5A500]">
                        {ch.number}
                      </span>
                    </div>

                    <h3 className="font-display mt-5 text-base font-extrabold tracking-tight text-[#14223F]">
                      {ch.number}. {ch.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {ch.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-3.5">
                    <p className="text-[11px] font-semibold tracking-wide text-[#14223F]/70 uppercase">
                      Scorecard Metric
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{ch.scorecard}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 5: WHAT MAKES THIS EBOOK DIFFERENT?
          ======================================================== */}
      <section
        id="system"
        className="relative overflow-hidden bg-[#14223F] py-20 text-white sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#F5A500]/10 blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-fly="up" className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F5A500]/30 bg-[#F5A500]/10 px-4 py-1 font-display text-xs font-bold tracking-[0.16em] text-[#F5A500] uppercase">
              <Layers className="h-3.5 w-3.5" /> Anatomy of Every Chapter
            </span>
            <h2
              data-jelly
              data-jelly-strength="0.95"
              className="font-display mt-4 text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-[2.6rem]"
            >
              Not Just Advice. A System You Can Actually Follow.
            </h2>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              Every one of the twelve chapters follows the exact same seven-part structure, so you always know where to look and what to do next.
            </p>
          </div>

          <div
            data-fly-group
            className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {CHAPTER_ANATOMY.map((item, idx) => (
              <div
                key={item.title}
                data-fly-card
                className={`rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm transition duration-300 hover:border-[#F5A500]/50 hover:bg-white/[0.09] ${
                  idx === 6 ? "sm:col-span-2 lg:col-span-1 xl:col-span-2" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-display inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5A500] text-xs font-black text-[#14223F]">
                    {item.badge}
                  </span>
                  <span className="h-[2px] w-10 bg-white/15" />
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
