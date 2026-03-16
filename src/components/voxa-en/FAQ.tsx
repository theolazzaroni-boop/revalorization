"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Does Voxa work for all types of businesses?",
    a: "Yes. Voxa works for any service or trade: construction, consulting, retail, healthcare, hospitality. If you can describe it out loud, Voxa can generate the quote or invoice.",
  },
  {
    q: "Is my voice data stored?",
    a: "Audio is processed in real time for transcription, then deleted. Only the text transcript is kept in your history — which you can clear at any time.",
  },
  {
    q: "Can the AI get amounts wrong?",
    a: "Voxa always shows you the quote or invoice for review before anything is sent. You stay in full control — the AI proposes, you approve.",
  },
  {
    q: "Do I need specific accounting software?",
    a: "No. Without any integration, you can download your quotes and invoices as PDF and share them however you like. Accounting sync is an optional Pro feature.",
  },
  {
    q: "How does the subscription work?",
    a: "Monthly subscription, cancel any time from your dashboard. No commitment, no hidden fees.",
  },
  {
    q: "Does Voxa handle VAT?",
    a: "Yes. During setup you define your VAT rate(s). Voxa automatically applies the correct rate to every quote and invoice.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-14 px-6 bg-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-4xl font-bold text-[#111111]"
            style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}
          >
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-1">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#EEEEEE]">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="w-full flex items-center justify-between py-5 text-left gap-4 group"
              >
                <span className="text-[15px] font-medium text-[#111111] group-hover:text-[#333333]">
                  {faq.q}
                </span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className={`shrink-0 text-[#888888] transition-transform duration-200 ${open === i ? "rotate-180" : ""}`}
                >
                  <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {open === i && (
                <div className="pb-5">
                  <p className="text-[15px] text-[#555555] leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
