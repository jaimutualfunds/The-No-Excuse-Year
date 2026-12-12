"use client";

import React, { useState } from "react";
import { Check, Compass, Eye, X, ZoomIn } from "lucide-react";
import { AUDIENCE_CARDS, COMMITMENT_CONTRACT_FIELDS } from "@/data/ebookData";

interface PagePreviewItem {
  id: string;
  label: string;
  pageNumber: string;
  caption: string;
  tilt: string;
  renderPage: () => React.ReactNode;
}

const PREVIEW_PAGES: PagePreviewItem[] = [
  {
    id: "cover",
    label: "The Cover",
    pageNumber: "Cover",
    caption: "Deep navy hardcover design with the 12 core areas of life.",
    tilt: "-rotate-2",
    renderPage: () => (
      <div className="flex h-full flex-col justify-between bg-[#14223F] p-5 text-white">
        <div>
          <p className="font-display text-[7px] tracking-[0.16em] text-[#97ACD2] uppercase">
            A PRACTICAL GUIDE TO FINISHING WHAT YOU START
          </p>
          <div className="mt-2.5 h-[3px] w-7 bg-[#F5A500]" />
          <div className="font-display mt-3.5 text-xl leading-[0.98] font-black">
            <span className="block">THE NO</span>
            <span className="block">EXCUSES</span>
            <span className="block text-[#F5A500]">YEAR</span>
          </div>
        </div>
        <div>
          <div className="h-[2px] w-full bg-[#F5A500]" />
          <p className="mt-2 text-[8px] leading-snug text-white/90">
            12 Resolutions. 12 Research-Backed Plans. Zero Excuses.
          </p>
          <p className="mt-3 text-[5.5px] text-[#9FB1D1]">
            Exercise | Food | Weight | Money | Debt | Mind | Sleep | Habits | Skills | Career | People | Focus
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "intro",
    label: "Introduction",
    pageNumber: "Page 3",
    caption: "Why resolutions disappear by February—and what 'no excuses' really means.",
    tilt: "rotate-1",
    renderPage: () => (
      <div className="flex h-full flex-col justify-between bg-white p-5 text-[#182033]">
        <div>
          <h4 className="font-display text-sm font-extrabold text-[#14223F]">Introduction</h4>
          <p className="mt-1.5 text-[8px] font-bold text-[#14223F]">Why This Book Exists</p>
          <p className="mt-1 text-[7px] leading-relaxed text-slate-600">
            Then February arrives, and most of those promises quietly disappear. Not because people are lazy, but because they were never given a plan that survives a bad week.
          </p>
          <p className="mt-2 text-[8px] font-bold text-[#14223F]">What &ldquo;No Excuses&rdquo; Really Means</p>
          <ul className="mt-1 space-y-1 text-[6.8px] text-slate-600">
            <li>• <strong>Own the plan.</strong> Decide in advance what, when, and where.</li>
            <li>• <strong>Shrink the first step</strong> until it is impossible to say no.</li>
            <li>• <strong>Go the distance, sustainably.</strong> Effort is unlimited; health comes first.</li>
          </ul>
          <div className="mt-2.5 border-l-2 border-[#F5A500] bg-[#FFF6E2] p-2">
            <p className="text-[6.5px] font-bold text-[#B67600]">A NOTE ON &ldquo;AT ANY COST&rdquo;</p>
            <p className="mt-0.5 text-[6.5px] text-[#182033]">
              Effort is unlimited, but health and safety come first. That is how you stay in the game long enough to win.
            </p>
          </div>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-1.5 text-[6px] text-slate-400">
          <span>THE NO EXCUSES YEAR</span>
          <span>3</span>
        </div>
      </div>
    ),
  },
  {
    id: "science",
    label: "The Science of Sticking",
    pageNumber: "Page 4",
    caption: "Six research-backed rules from Swedish & UCL habit studies.",
    tilt: "-rotate-1",
    renderPage: () => (
      <div className="flex h-full flex-col justify-between bg-white p-5 text-[#182033]">
        <div>
          <h4 className="font-display text-sm font-extrabold text-[#14223F]">The Science of Sticking</h4>
          <div className="mt-2 space-y-2">
            {[
              ["Rule 1: Aim toward something", "Approach goals succeeded 59% vs 47% for avoidance."],
              ["Rule 2: Make an if-then plan", "94-study meta-analysis (d = 0.65) shows clear advantage."],
              ["Rule 3: Longer than 21 days", "UCL study averaged 66 days—plan 10 weeks per habit."],
              ["Rule 4: Start small, then scale", "Define a Minimum Viable Day for tired or busy days."],
            ].map(([title, body]) => (
              <div key={title} className="border-l-2 border-[#14223F] bg-slate-50 px-2 py-1">
                <p className="text-[7px] font-bold text-[#14223F]">{title}</p>
                <p className="text-[6.3px] text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-1.5 text-[6px] text-slate-400">
          <span>THE NO EXCUSES YEAR</span>
          <span>4</span>
        </div>
      </div>
    ),
  },
  {
    id: "chapter1",
    label: "Chapter 1 Layout",
    pageNumber: "Page 7",
    caption: "Inside Move More: By the Numbers, Excuses Retired & Your 5-Step Plan.",
    tilt: "rotate-2",
    renderPage: () => (
      <div className="flex h-full flex-col justify-between bg-white p-5 text-[#182033]">
        <div>
          <div className="flex items-center gap-2.5 rounded-md border-l-3 border-[#F5A500] bg-[#14223F] px-3 py-2 text-white">
            <span className="font-display text-lg font-black text-[#F5A500]">01</span>
            <div>
              <p className="text-[6px] text-slate-300">CHAPTER 1</p>
              <p className="font-display text-xs font-extrabold">Move More</p>
            </div>
          </div>
          <div className="mt-2 border-l-2 border-[#F5A500] bg-[#FFF6E2] p-2">
            <p className="text-[6.5px] font-bold text-[#B67600]">BY THE NUMBERS</p>
            <p className="text-[6.3px] text-[#182033]">
              Top U.S. resolution (25% in YouGov). WHO recommends 150–300 moderate minutes weekly.
            </p>
          </div>
          <p className="mt-2 text-[7.5px] font-bold text-[#14223F]">Excuses, Retired</p>
          <div className="mt-1 overflow-hidden rounded border border-slate-200 text-[6px]">
            <div className="grid grid-cols-2 bg-[#14223F] px-1.5 py-1 font-bold text-white">
              <span>THE EXCUSE</span>
              <span>THE ANSWER</span>
            </div>
            <div className="grid grid-cols-2 gap-1 px-1.5 py-1 text-slate-600">
              <span className="italic">&ldquo;I don&apos;t have time.&rdquo;</span>
              <span>Three 10-min walks = 30 min.</span>
            </div>
          </div>
          <p className="mt-2 text-[7.5px] font-bold text-[#14223F]">Your Plan</p>
          <p className="text-[6.3px] text-slate-600">1. Set Minimum Viable Workout • 2. Calendar slots • 3. Remove friction</p>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-1.5 text-[6px] text-slate-400">
          <span>THE NO EXCUSES YEAR</span>
          <span>7</span>
        </div>
      </div>
    ),
  },
  {
    id: "roadmap",
    label: "12-Month Roadmap",
    pageNumber: "Page 31",
    caption: "Month-by-month sequence from Sleep in Month 1 to Invest in People in Month 12.",
    tilt: "-rotate-1",
    renderPage: () => (
      <div className="flex h-full flex-col justify-between bg-white p-5 text-[#182033]">
        <div>
          <h4 className="font-display text-sm font-extrabold text-[#14223F]">Your 12-Month Roadmap</h4>
          <div className="mt-2 overflow-hidden rounded border border-slate-200 text-[6px]">
            <div className="grid grid-cols-3 bg-[#14223F] px-2 py-1 font-bold text-white">
              <span>WHEN</span>
              <span>FOCUS</span>
              <span>KEYSTONE</span>
            </div>
            {[
              ["Month 1", "Sleep Like It Matters", "Fixed wake time"],
              ["Month 2", "Move More", "3 sessions / week"],
              ["Month 3", "Eat Better", "One daily add"],
              ["Month 4", "Mind and Mood", "Daily check-in"],
              ["Month 5", "Reclaim Attention", "20 pages / day"],
              ["Month 6", "Break a Bad Habit", "Quit date + support"],
            ].map(([w, f, k]) => (
              <div key={w} className="grid grid-cols-3 border-t border-slate-100 px-2 py-1 text-slate-700">
                <span className="font-bold">{w}</span>
                <span>{f}</span>
                <span className="text-slate-500">{k}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 border-l-2 border-[#14223F] bg-slate-50 p-1.5 text-[6px]">
            <strong className="text-[#B67600]">THE STACKING RULE:</strong> Shrink last month&apos;s habit to its Minimum Viable Day.
          </div>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-1.5 text-[6px] text-slate-400">
          <span>THE NO EXCUSES YEAR</span>
          <span>31</span>
        </div>
      </div>
    ),
  },
  {
    id: "contract",
    label: "Commitment Contract",
    pageNumber: "Page 33",
    caption: "Turn priorities into written rules, accountability, and excuse answers.",
    tilt: "rotate-1",
    renderPage: () => (
      <div className="flex h-full flex-col justify-between bg-white p-5 text-[#182033]">
        <div>
          <h4 className="font-display text-sm font-extrabold text-[#14223F]">Your Commitment Contract</h4>
          <p className="mt-1 text-[6.5px] text-slate-500">Writing a goal down makes it real.</p>
          <div className="mt-2.5 space-y-2">
            {COMMITMENT_CONTRACT_FIELDS.slice(0, 6).map((f) => (
              <div key={f} className="border-b border-slate-300 pb-1">
                <p className="text-[6.3px] font-bold text-[#14223F]">{f}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[6.3px] text-slate-500">Signed: _____________ Date: _______</p>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-1.5 text-[6px] text-slate-400">
          <span>THE NO EXCUSES YEAR</span>
          <span>33</span>
        </div>
      </div>
    ),
  },
  {
    id: "tracker",
    label: "30-Day Habit Tracker",
    pageNumber: "Page 34",
    caption: "Daily completion grid plus weekly scorecard review table.",
    tilt: "-rotate-2",
    renderPage: () => (
      <div className="flex h-full flex-col justify-between bg-white p-5 text-[#182033]">
        <div>
          <h4 className="font-display text-sm font-extrabold text-[#14223F]">30-Day Habit Tracker</h4>
          <p className="mt-1 text-[6.3px] text-slate-500">Remember: never miss twice.</p>
          <div className="mt-2 overflow-hidden rounded border border-slate-200">
            <div className="grid grid-cols-11 bg-[#14223F] px-1 py-1 text-[5.5px] font-bold text-white">
              <span className="col-span-3">HABIT</span>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <span key={n} className="text-center">{n}</span>
              ))}
            </div>
            {[1, 2, 3, 4, 5].map((r) => (
              <div key={r} className="grid grid-cols-11 border-t border-slate-200 px-1 py-1.5 text-[5.5px]">
                <span className="col-span-3 text-slate-400">Habit {r}</span>
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="border-l border-slate-100" />
                ))}
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-[6.5px] font-bold text-[#B67600]">Weekly scorecard</p>
          <div className="mt-1 rounded border border-slate-200 bg-slate-50 px-2 py-1.5 text-[5.8px] text-slate-500">
            Week • Scorecard # • What worked • What I&apos;ll adjust
          </div>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-1.5 text-[6px] text-slate-400">
          <span>THE NO EXCUSES YEAR</span>
          <span>34</span>
        </div>
      </div>
    ),
  },
];

export function AudienceAndPreview() {
  const [activePreview, setActivePreview] = useState<PagePreviewItem | null>(null);

  return (
    <>
      {/* ========================================================
          SECTION 8: WHO IS THIS EBOOK FOR?
          ======================================================== */}
      <section id="who-for" className="bg-[#F3F4F6] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-fly="up" className="mx-auto max-w-3xl text-center">
            <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
              Built for Real Schedules
            </span>
            <h2
              data-jelly
              data-jelly-strength="0.95"
              className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl"
            >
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

      {/* ========================================================
          SECTION 9: PRODUCT PREVIEW
          ======================================================== */}
      <section id="preview" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-fly="up" className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
              <Eye className="h-4 w-4" /> Actual Pages Inside
            </span>
            <h2
              data-jelly
              data-jelly-strength="0.95"
              className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl"
            >
              Take a Look Inside The No Excuses Year.
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Click any page mockup below to inspect the layout and structure directly.
            </p>
          </div>

          <div
            data-fly-group
            className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {PREVIEW_PAGES.map((page) => (
              <button
                key={page.id}
                type="button"
                data-fly-card
                onClick={() => setActivePreview(page)}
                className="group flex flex-col text-left focus:outline-none cursor-pointer"
              >
                <div
                  className={`relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_18px_38px_-14px_rgba(20,34,63,0.22)] transition duration-300 group-hover:rotate-0 group-hover:-translate-y-2 group-hover:shadow-[0_26px_48px_-12px_rgba(20,34,63,0.3)] ${page.tilt}`}
                >
                  {page.renderPage()}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#14223F]/0 transition duration-200 group-hover:bg-[#14223F]/20">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#14223F] opacity-0 shadow-md transition group-hover:opacity-100">
                      <ZoomIn className="h-3.5 w-3.5" /> Inspect Page
                    </span>
                  </div>
                </div>
                <div className="mt-4 px-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-extrabold text-[#14223F]">
                      {page.label}
                    </h3>
                    <span className="text-xs font-semibold text-[#F5A500]">
                      {page.pageNumber}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">
                    {page.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal for inspecting page previews */}
      {activePreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview of ${activePreview.label}`}
          onClick={() => setActivePreview(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1326]/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
              <div>
                <p className="font-display text-sm font-extrabold text-[#14223F]">
                  {activePreview.label}
                </p>
                <p className="text-xs text-slate-500">{activePreview.pageNumber}</p>
              </div>
              <button
                type="button"
                onClick={() => setActivePreview(null)}
                aria-label="Close page preview"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#14223F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="bg-slate-100 p-6">
              <div className="mx-auto aspect-[3/4] w-full max-w-[320px] overflow-hidden rounded-lg border border-slate-200 shadow-lg">
                {activePreview.renderPage()}
              </div>
              <p className="mt-4 text-center text-xs text-slate-600">
                {activePreview.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
