"use client";

import { useState } from "react";

const plans = [
  {
    name: "Starter",
    priceMonthly: 29,
    priceAnnual: 24,
    highlight: false,
    badge: null,
    features: [
      { label: "Quotes & invoices / month", value: "Up to 20" },
      { label: "PDF export", value: "✓" },
      { label: "Accounting sync", value: "—" },
      { label: "Price catalogue", value: "—" },
      { label: "Voice history", value: "7 days" },
      { label: "Users", value: "1" },
      { label: "Support", value: "Email" },
    ],
    cta: "Get started",
  },
  {
    name: "Pro",
    priceMonthly: 59,
    priceAnnual: 49,
    highlight: true,
    badge: "Most popular",
    features: [
      { label: "Quotes & invoices / month", value: "Unlimited" },
      { label: "PDF export", value: "✓" },
      { label: "Accounting sync", value: "✓" },
      { label: "Price catalogue", value: "✓" },
      { label: "Voice history", value: "Unlimited" },
      { label: "Users", value: "Up to 3" },
      { label: "Support", value: "Dedicated line" },
    ],
    cta: "Get started",
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="py-14 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-4">
          <div className="inline-block bg-[#F5F5F5] border border-[#EEEEEE] rounded-full px-5 py-2 text-sm text-[#555555]">
            🎉 Early access — preferential rates for the first 50 sign-ups
          </div>
        </div>

        <div className="text-center mb-10">
          <h2
            className="text-4xl font-bold text-[#111111] mb-4"
            style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}
          >
            One simple price. No surprises.
          </h2>
          <div className="inline-flex items-center gap-1 bg-[#F5F5F5] rounded-xl p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                !annual ? "bg-white text-[#111111] shadow-sm" : "text-[#888888]"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                annual ? "bg-white text-[#111111] shadow-sm" : "text-[#888888]"
              }`}
            >
              Annual
              <span className="text-xs bg-[#111111] text-white px-2 py-0.5 rounded-full">-17%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {plans.map((plan) => {
            const price = annual ? plan.priceAnnual : plan.priceMonthly;
            return (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 border relative ${
                  plan.highlight
                    ? "border-[#111111] border-2 bg-white shadow-lg"
                    : "border-[#EEEEEE] bg-[#F5F5F5]"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-[#111111] text-white text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap">
                      ⭐ {plan.badge}
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-bold text-[#111111] mb-3">{plan.name}</h3>
                  <div className="flex items-end gap-1">
                    <span
                      className="text-5xl font-bold text-[#111111]"
                      style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.03em" }}
                    >
                      €{price}
                    </span>
                    <span className="text-[#888888] mb-2">/ month</span>
                  </div>
                  {annual && (
                    <p className="text-xs text-[#888888] mt-1">
                      €{price * 12} / year — instead of €{plan.priceMonthly * 12}
                    </p>
                  )}
                </div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((f, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                      <span className="text-[#666666]">{f.label}</span>
                      <span
                        className={`font-medium ${
                          f.value === "✓" || f.value === "Unlimited"
                            ? "text-[#111111]"
                            : f.value === "—"
                            ? "text-[#CCCCCC]"
                            : "text-[#555555]"
                        }`}
                      >
                        {f.value}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className={`w-full py-3 rounded-xl font-medium transition-colors ${
                    plan.highlight
                      ? "bg-[#111111] text-white hover:bg-[#333333]"
                      : "bg-white text-[#111111] border border-[#DDDDDD] hover:border-[#111111]"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
