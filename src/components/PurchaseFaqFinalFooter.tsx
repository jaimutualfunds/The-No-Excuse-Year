"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronDown, Lock, ShieldCheck, X } from "lucide-react";
import { BookMockup3D } from "./BookMockup3D";
import { CtaButton } from "./CtaButton";
import { useSiteConfig } from "./SiteConfigContext";
import { FAQS } from "@/data/ebookData";

type LegalModalKind = "privacy" | "terms" | "refund" | "contact" | null;

export function PurchaseFaqFinalFooter() {
  const product = useSiteConfig();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [legalModal, setLegalModal] = useState<LegalModalKind>(null);

  return (
    <>
      {/* ========================================================
          SECTION 10: PURCHASE SECTION
          ======================================================== */}
      <section
        id="purchase"
        className="relative overflow-hidden bg-[#14223F] py-20 text-white sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#F5A500]/10 blur-3xl"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div
            data-fly="zoom"
            className="rounded-3xl border border-white/15 bg-white/[0.04] p-7 shadow-2xl backdrop-blur-sm sm:p-12"
          >
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="flex justify-center lg:col-span-5">
                <BookMockup3D
                  size="md"
                  interactiveTilt={true}
                  bookRef={(el) => {
                    if (el) el.id = "purchase-book-3d";
                  }}
                />
              </div>

              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#F5A500]/40 bg-[#F5A500]/15 px-3.5 py-1 font-display text-xs font-bold tracking-wider text-[#F5A500] uppercase">
                  Complete Digital Edition
                </span>

                <h2
                  data-jelly
                  data-jelly-strength="1.05"
                  className="font-display mt-4 text-3xl leading-tight font-extrabold text-white sm:text-4xl"
                >
                  Your Next Year Doesn&apos;t Have to Look Like Your Last.
                </h2>

                <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                  You can keep making the same promises, or you can start following a plan. Make this year count.
                </p>

                <div className="mt-6 rounded-2xl border border-white/10 bg-[#0E1930]/80 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        The No Excuses Year
                      </p>
                      <p className="text-xs text-slate-300">
                        Digital PDF eBook • Instant Access
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                        One-Time Purchase
                      </span>
                      <span className="font-display text-3xl font-black text-[#F5A500]">
                        {product.formattedPrice}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {[
                      "12 practical chapters",
                      "Research-backed guidance",
                      "The 12-month roadmap",
                      "Commitment Contract",
                      "30-Day Habit Tracker",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-100">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5A500]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col items-start gap-3">
                  <CtaButton
                    label="GET THIS EBOOK"
                    showPrice={true}
                    size="lg"
                    className="w-full sm:w-auto"
                  />
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5 text-[#F5A500]" /> Secure Payment
                    </span>
                    <span>|</span>
                    <span>Instant Digital Access</span>
                    <span>|</span>
                    <span>PDF Format</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 11: FAQ ACCORDION
          ======================================================== */}
      <section id="faq" className="bg-[#FFF6E2]/45 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div data-fly="up" className="text-center">
            <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
              Common Questions
            </span>
            <h2
              data-jelly
              data-jelly-strength="0.9"
              className="font-display mt-3 text-3xl leading-tight font-extrabold text-[#14223F] sm:text-4xl"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div data-fly-group className="mt-12 space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  data-fly-card
                  className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition hover:border-[#14223F]/25"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-[#14223F] sm:text-lg">
                      {index + 1}. {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#14223F] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#F5A500]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 pt-3 pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 12: FINAL CALL TO ACTION
          ======================================================== */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div data-fly="left" className="lg:col-span-7">
            <span className="font-display text-xs font-bold tracking-[0.18em] text-[#F5A500] uppercase">
              Motivation Is a Spark. Systems Are the Fire.
            </span>
            <h2
              data-jelly
              data-jelly-strength="1.15"
              className="font-display mt-3 text-3xl leading-tight font-black text-[#14223F] sm:text-4xl lg:text-5xl"
            >
              One Year From Now, You&apos;ll Wish You Had Started Today.
            </h2>
            <p className="mt-5 text-lg font-medium text-[#182033]/85">
              Start with one goal. Follow one plan. Take one small step.
            </p>
            <p className="mt-2 font-display text-base font-bold text-[#14223F] italic">
              &ldquo;Your year starts with the next small step.&rdquo;
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <CtaButton label="GET THIS EBOOK" showPrice={true} size="lg" />
              <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                Instant Digital Access | PDF Format | Secure Checkout
              </p>
            </div>
          </div>

          <div data-fly="right" className="flex justify-center lg:col-span-5">
            <BookMockup3D
              size="md"
              interactiveTilt={true}
              bookRef={(el) => {
                if (el) el.id = "final-book-3d";
              }}
            />
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 13: FOOTER
          ======================================================== */}
      <footer className="border-t border-white/10 bg-[#0E1930] pt-12 pb-24 text-slate-300 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-lg font-extrabold tracking-tight text-white">
                THE NO EXCUSES YEAR
              </p>
              <p className="mt-1 text-xs text-slate-400">
                12 Resolutions. 12 Research-Backed Plans. Zero Excuses.
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm font-medium">
              <button
                type="button"
                onClick={() => setLegalModal("privacy")}
                className="transition hover:text-[#F5A500] cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("terms")}
                className="transition hover:text-[#F5A500] cursor-pointer"
              >
                Terms and Conditions
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("refund")}
                className="transition hover:text-[#F5A500] cursor-pointer"
              >
                Refund Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("contact")}
                className="transition hover:text-[#F5A500] cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-slate-400 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} {product.authorName} &bull; {product.brandOwner} ({product.businessLocation}) — The No Excuses Year. All rights reserved.
            </p>
            <p>
              General educational content only; not medical, psychological, legal, or financial advice.
            </p>
          </div>
        </div>
      </footer>

      {/* Legal & Contact Placeholder Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1326]/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white p-6 text-[#182033] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-display text-lg font-extrabold text-[#14223F]">
                {legalModal === "privacy" && "Privacy Policy"}
                {legalModal === "terms" && "Terms and Conditions"}
                {legalModal === "refund" && "Refund Policy"}
                {legalModal === "contact" && "Contact Information"}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
              {legalModal === "privacy" && (
                <>
                  <p>
                    We respect your privacy and collect only the minimal information needed to deliver your digital eBook and respond to support inquiries.
                  </p>
                  <p className="rounded-lg bg-[#FFF6E2] p-3 text-xs text-[#14223F]">
                    <strong>Placeholder Note:</strong> Update this policy with your final payment processor details once checkout is connected, along with your contact email ({product.supportEmail}).
                  </p>
                </>
              )}
              {legalModal === "terms" && (
                <>
                  <p>
                    By purchasing <strong>The No Excuses Year</strong>, you receive a single-user personal license to download and use the PDF and its worksheets for personal growth. Redistribution or resale is prohibited.
                  </p>
                  <p>
                    As stated in the book&apos;s disclaimer, the content is for general information and motivation only and is not medical, psychological, legal, or financial advice.
                  </p>
                  <p className="rounded-lg bg-[#FFF6E2] p-3 text-xs text-[#14223F]">
                    <strong>Placeholder Note:</strong> Replace jurisdiction and business entity placeholders ({product.brandOwner}, {product.businessLocation}) with your registered details.
                  </p>
                </>
              )}
              {legalModal === "refund" && (
                <>
                  <p>
                    Because <strong>The No Excuses Year</strong> is delivered as an instant digital PDF download, please clearly specify your refund window and conditions here before launching.
                  </p>
                  <p>
                    If you experience any technical issue downloading your file after verified payment, contact{" "}
                    <span className="font-semibold text-[#14223F]">{product.supportEmail}</span>{" "}
                    with your Order ID for immediate assistance.
                  </p>
                  <p className="rounded-lg bg-[#FFF6E2] p-3 text-xs text-[#14223F]">
                    <strong>Placeholder Note:</strong> Insert your exact refund policy terms (e.g., non-refundable once downloaded or X-day satisfaction policy) prior to accepting live payments.
                  </p>
                </>
              )}
              {legalModal === "contact" && (
                <>
                  <p>Need help with an order or download link? Reach out using the details below:</p>
                  <div className="space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
                    <p>
                      <strong>Owner / Name:</strong> {product.authorName}
                    </p>
                    <p>
                      <strong>Brand / Publisher:</strong> {product.brandOwner}
                    </p>
                    <p>
                      <strong>Location:</strong> {product.businessLocation}
                    </p>
                    <p>
                      <strong>Support Email:</strong> {product.supportEmail}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500">
                    Configure these values via <code>NEXT_PUBLIC_AUTHOR_NAME</code>,{" "}
                    <code>NEXT_PUBLIC_BRAND_OWNER</code>,{" "}
                    <code>NEXT_PUBLIC_BUSINESS_LOCATION</code>, and{" "}
                    <code>NEXT_PUBLIC_SUPPORT_EMAIL</code> in <code>.env.local</code>.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
