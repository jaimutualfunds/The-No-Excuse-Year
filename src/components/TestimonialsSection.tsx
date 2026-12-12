"use client";

import React from "react";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/ebookData";

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-[#FFF6E2]/55 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-fly="up" className="mx-auto max-w-3xl text-center">
          <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
            Reader Reviews
          </span>
          <h2 className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl">
            Why Readers Recommend The No Excuses Year
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Hear how readers are putting the 12 plans, 12-Month Roadmap, and practical worksheets into action.
          </p>
        </div>

        <div
          data-fly-group
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.name}
              data-fly-card
              className={`flex flex-col justify-between rounded-2xl border border-[#14223F]/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#F5A500]/60 hover:shadow-[0_20px_40px_-16px_rgba(20,34,63,0.16)] ${
                idx === 3 ? "lg:col-start-1" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-[#F5A500] text-[#F5A500]"
                      />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-[#14223F]/20" />
                </div>

                <h3 className="font-display mt-4 text-base font-extrabold text-[#14223F]">
                  &ldquo;{item.highlight}&rdquo;
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#14223F] font-display text-xs font-extrabold text-[#F5A500]">
                  {item.name.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#14223F]">
                    {item.name}
                  </p>
                  <p className="text-[11px] font-semibold text-emerald-700">
                    5.0 ★ Reader Recommendation
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
