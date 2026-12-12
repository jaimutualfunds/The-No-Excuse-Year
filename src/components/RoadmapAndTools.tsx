"use client";

import React from "react";
import { CalendarDays, Repeat } from "lucide-react";
import { ROADMAP_MONTHS } from "@/data/ebookData";

export function RoadmapAndTools() {
  return (
    <section id="roadmap" className="bg-[#FFF6E2]/55 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-fly="up" className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.18em] text-[#14223F]/75 uppercase">
            <CalendarDays className="h-4 w-4 text-[#F5A500]" /> Progressive Stacking System
          </span>
          <h2 className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl lg:text-[2.6rem]">
            Your Entire Year. One Step at a Time.
          </h2>
          <p className="mt-4 text-base text-slate-700 sm:text-lg">
            The book includes a complete 12-month roadmap so you can progressively build all twelve habits—starting with foundational energy habits (sleep, movement, food, and mood) before tackling finances, skills, and career.
          </p>
        </div>

        {/* 12-Month Timeline Grid */}
        <div
          data-fly-group
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {ROADMAP_MONTHS.map((m) => (
            <div
              key={m.month}
              data-fly-card
              className="group relative flex flex-col justify-between rounded-2xl border border-[#14223F]/10 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#F5A500] hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#14223F] px-3 py-1 font-display text-xs font-bold text-[#F5A500]">
                    {m.label}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">
                    {m.chapter}
                  </span>
                </div>
                <h3 className="font-display mt-3.5 text-lg font-extrabold text-[#14223F]">
                  {m.focus}
                </h3>
              </div>
              <p className="mt-2.5 border-t border-slate-100 pt-2.5 text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-[#14223F]">Keystone Action:</span>{" "}
                {m.keystoneAction}
              </p>
            </div>
          ))}
        </div>

        {/* The Stacking Rule Callout (exact concept from Page 32) */}
        <div
          data-fly="zoom"
          className="mt-10 rounded-2xl border-l-4 border-[#14223F] bg-white p-6 shadow-md sm:p-8"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF6E2] text-[#14223F]">
              <Repeat className="h-6 w-6 text-[#F5A500]" />
            </div>
            <div>
              <p className="font-display text-xs font-extrabold tracking-[0.16em] text-[#F5A500] uppercase">
                The Stacking Rule
              </p>
              <p className="mt-1.5 text-base leading-relaxed font-medium text-[#182033] sm:text-lg">
                When a new month begins, don&apos;t drop last month&apos;s habit. Shrink earlier habits to their{" "}
                <strong className="font-bold text-[#14223F]">Minimum Viable Day</strong>{" "}
                (&ldquo;maintenance mode&rdquo;) while giving your new monthly focus your best effort. By December, you are running a dozen small systems that, together, change a life.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
