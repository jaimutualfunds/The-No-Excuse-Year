"use client";

import React from "react";
import { CalendarDays, Repeat, FileCheck2, Grid3X3 } from "lucide-react";
import { ROADMAP_MONTHS, COMMITMENT_CONTRACT_FIELDS } from "@/data/ebookData";

export function RoadmapAndTools() {
  return (
    <>
      {/* ========================================================
          SECTION 6: THE 12-MONTH ROADMAP
          ======================================================== */}
      <section id="roadmap" className="bg-[#FFF6E2]/55 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-fly="up" className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.18em] text-[#14223F]/75 uppercase">
              <CalendarDays className="h-4 w-4 text-[#F5A500]" /> Progressive Stacking System
            </span>
            <h2
              data-jelly
              data-jelly-strength="0.95"
              className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl lg:text-[2.6rem]"
            >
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

      {/* ========================================================
          SECTION 7: BONUS PRACTICAL TOOLS INCLUDED
          ======================================================== */}
      <section id="tools" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-fly="up" className="mx-auto max-w-3xl text-center">
            <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
              Ready-to-Use Worksheets Included Inside
            </span>
            <h2
              data-jelly
              data-jelly-strength="0.95"
              className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl"
            >
              More Than Just 12 Chapters. Tools to Put Your Plans Into Action.
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Print them or fill them in on your device—both practical templates are included right inside the PDF.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Tool 1: Your Commitment Contract (PDF Page 34) */}
            <div
              data-fly="left"
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F3F4F6]/60 p-6 shadow-sm sm:p-8"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14223F] text-[#F5A500]">
                    <FileCheck2 className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#F5A500] uppercase">
                      Worksheet 1 • Page 33
                    </span>
                    <h3 className="font-display text-xl font-extrabold text-[#14223F]">
                      YOUR COMMITMENT CONTRACT
                    </h3>
                  </div>
                </div>

                {/* Faithful recreated preview */}
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-inner sm:p-6">
                  <p className="font-display text-sm font-extrabold text-[#14223F]">
                    Your Commitment Contract
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Writing a goal down makes it real. Fill this in by hand or on screen, then keep it where you will see it.
                  </p>
                  <div className="mt-4 space-y-3">
                    {COMMITMENT_CONTRACT_FIELDS.map((field) => (
                      <div key={field} className="border-b border-slate-300 pb-2">
                        <p className="text-[11px] font-bold text-[#14223F]">{field}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4 text-[11px] font-medium text-slate-600">
                    <span className="flex-1 border-b border-slate-300 pb-1">Signed:</span>
                    <span className="w-28 border-b border-slate-300 pb-1">Date:</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tool 2: 30-Day Habit Tracker (PDF Page 35) */}
            <div
              data-fly="right"
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#F3F4F6]/60 p-6 shadow-sm sm:p-8"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14223F] text-[#F5A500]">
                    <Grid3X3 className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="text-xs font-bold tracking-wider text-[#F5A500] uppercase">
                      Worksheet 2 • Page 34
                    </span>
                    <h3 className="font-display text-xl font-extrabold text-[#14223F]">
                      30-DAY HABIT TRACKER
                    </h3>
                  </div>
                </div>

                {/* Faithful recreated preview */}
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-inner sm:p-6">
                  <p className="font-display text-sm font-extrabold text-[#14223F]">
                    30-Day Habit Tracker
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Write your habit in the left column and put a mark in each box you complete. Remember: never miss twice.
                  </p>

                  {/* Compact faithful grid */}
                  <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                    <div className="grid grid-cols-[90px_repeat(15,minmax(0,1fr))] bg-[#14223F] text-[9px] font-bold text-white">
                      <div className="px-2 py-1.5">HABIT</div>
                      {Array.from({ length: 15 }, (_, i) => (
                        <div key={i} className="border-l border-white/15 py-1.5 text-center">
                          {i + 1}
                        </div>
                      ))}
                    </div>
                    {[1, 2, 3, 4].map((row) => (
                      <div
                        key={row}
                        className="grid grid-cols-[90px_repeat(15,minmax(0,1fr))] border-t border-slate-200 text-[9px]"
                      >
                        <div className="bg-slate-50 px-2 py-2 font-medium text-slate-400">
                          Habit {row}
                        </div>
                        {Array.from({ length: 15 }, (_, col) => {
                          const checked = (row === 1 && col < 9 && col !== 4) || (row === 2 && col < 6);
                          return (
                            <div
                              key={col}
                              className="flex items-center justify-center border-l border-slate-200 py-2"
                            >
                              {checked && (
                                <span className="h-2 w-2 rounded-xs bg-[#F5A500]" />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  {/* Weekly Scorecard table */}
                  <p className="mt-4 text-[11px] font-bold text-[#B67600]">
                    Weekly scorecard (copy your chapter&apos;s number here each week)
                  </p>
                  <div className="mt-1.5 overflow-hidden rounded-lg border border-slate-200 text-[10px]">
                    <div className="grid grid-cols-4 bg-[#14223F] px-2.5 py-1.5 font-bold text-white">
                      <span>Week</span>
                      <span>Scorecard #</span>
                      <span>What worked</span>
                      <span>What I&apos;ll adjust</span>
                    </div>
                    {[1, 2, 3].map((wk) => (
                      <div
                        key={wk}
                        className="grid grid-cols-4 border-t border-slate-200 px-2.5 py-1.5 text-slate-500"
                      >
                        <span className="font-semibold text-[#14223F]">{wk}</span>
                        <span>—</span>
                        <span>—</span>
                        <span>—</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
