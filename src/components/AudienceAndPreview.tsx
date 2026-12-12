"use client";

import React from "react";
import { Check, Compass } from "lucide-react";
import { AUDIENCE_CARDS } from "@/data/ebookData";

export function AudienceAndPreview() {
  return (
    <section id="who-for" className="bg-[#F3F4F6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-fly="up" className="mx-auto max-w-3xl text-center">
          <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
            Built for Real Schedules
          </span>
          <h2 className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl">
            This Is for People Who Are Ready to Stop Starting Over.
          </h2>
        </div>

        <div
          data-fly-group
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {AUDIENCE_CARDS.map((card) => (
            <div
              key={card.title}
              data-fly-card
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#F5A500]/60 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5A500] text-[#14223F]">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#14223F]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          data-fly="up"
          className="mx-auto mt-10 flex max-w-4xl flex-col items-start gap-4 rounded-2xl border border-[#14223F]/15 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-7"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14223F] text-[#F5A500]">
            <Compass className="h-5 w-5" />
          </span>
          <p className="text-sm leading-relaxed text-[#182033] sm:text-base">
            <strong className="font-display font-bold text-[#14223F]">
              You do not need to tackle all twelve resolutions at once.
            </strong>{" "}
            As explained in <em>How to Use This Book</em>, the twelve chapters are a menu—not a to-do list for January 1st. Start by choosing{" "}
            <strong>one to three priorities</strong> for the next 90 days, or stack them one month at a time.
          </p>
        </div>
      </div>
    </section>
  );
}
