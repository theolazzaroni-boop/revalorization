"use client";

import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  company: string;
  sector: string;
  invoicesPerMonth: string;
  usesAccounting: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    sector: "",
    invoicesPerMonth: "",
    usesAccounting: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Errors = {};
    if (!form.name.trim()) newErrors.name = "This field is required.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "A valid email is required.";
    if (!form.company.trim()) newErrors.company = "This field is required.";
    if (!form.sector) newErrors.sector = "This field is required.";
    if (!form.invoicesPerMonth) newErrors.invoicesPerMonth = "This field is required.";
    if (!form.usesAccounting) newErrors.usesAccounting = "This field is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang: "en" }),
      });
    } catch {
      // Still show success in MVP
    }
    setLoading(false);
    setSubmitted(true);
  };

  const field = (key: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  if (submitted) {
    return (
      <section id="contact" className="py-14 px-6 bg-[#F5F5F5]">
        <div className="max-w-lg mx-auto text-center">
          <div className="bg-white rounded-2xl p-12 border border-[#EEEEEE]">
            <div className="w-14 h-14 bg-[#111111] rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-[#111111] mb-3">You&apos;re in!</h3>
            <p className="text-[#666666] leading-relaxed">
              Thanks! We&apos;ll reach out within 24 hours. Check your inbox for a confirmation email.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-14 px-6 bg-[#F5F5F5]">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-10">
          <h2
            className="text-4xl font-bold text-[#111111] mb-4"
            style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}
          >
            Dictate your first quote today
          </h2>
          <p className="text-[#888888]">
            Join the community of business owners using Voxa every day. We&apos;ll get back to you the same day.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-10 border border-[#EEEEEE]">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="en-name" className="block text-sm font-medium text-[#333333] mb-1.5">
                Full name <span aria-hidden="true">*</span>
              </label>
              <input
                id="en-name"
                type="text"
                value={form.name}
                onChange={(e) => field("name", e.target.value)}
                placeholder="James Wilson"
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition ${
                  errors.name ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="en-email" className="block text-sm font-medium text-[#333333] mb-1.5">
                Work email <span aria-hidden="true">*</span>
              </label>
              <input
                id="en-email"
                type="email"
                value={form.email}
                onChange={(e) => field("email", e.target.value)}
                placeholder="james@mybusiness.com"
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition ${
                  errors.email ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="en-company" className="block text-sm font-medium text-[#333333] mb-1.5">
                Business name <span aria-hidden="true">*</span>
              </label>
              <input
                id="en-company"
                type="text"
                value={form.company}
                onChange={(e) => field("company", e.target.value)}
                placeholder="Wilson Roofing"
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition ${
                  errors.company ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              />
              {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
            </div>

            <div>
              <label htmlFor="en-sector" className="block text-sm font-medium text-[#333333] mb-1.5">
                Industry <span aria-hidden="true">*</span>
              </label>
              <select
                id="en-sector"
                value={form.sector}
                onChange={(e) => field("sector", e.target.value)}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition bg-white appearance-none ${
                  errors.sector ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              >
                <option value="">Select…</option>
                <option value="construction">Construction / Trades</option>
                <option value="retail">Retail / Distribution</option>
                <option value="professional-services">Professional services</option>
                <option value="health">Health & wellness</option>
                <option value="hospitality">Hospitality</option>
                <option value="transport">Transport / Logistics</option>
                <option value="real-estate">Real estate</option>
                <option value="consulting">Consulting / Freelance</option>
                <option value="other">Other</option>
              </select>
              {errors.sector && <p className="text-red-500 text-xs mt-1">{errors.sector}</p>}
            </div>

            <div>
              <label htmlFor="en-invoices" className="block text-sm font-medium text-[#333333] mb-1.5">
                Quotes & invoices per month <span aria-hidden="true">*</span>
              </label>
              <select
                id="en-invoices"
                value={form.invoicesPerMonth}
                onChange={(e) => field("invoicesPerMonth", e.target.value)}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition bg-white appearance-none ${
                  errors.invoicesPerMonth ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              >
                <option value="">Select…</option>
                <option value="<10">&lt; 10</option>
                <option value="10-30">10–30</option>
                <option value="30-50">30–50</option>
                <option value="50+">50+</option>
              </select>
              {errors.invoicesPerMonth && <p className="text-red-500 text-xs mt-1">{errors.invoicesPerMonth}</p>}
            </div>

            <div>
              <label htmlFor="en-accounting" className="block text-sm font-medium text-[#333333] mb-1.5">
                Do you use accounting software? <span aria-hidden="true">*</span>
              </label>
              <select
                id="en-accounting"
                value={form.usesAccounting}
                onChange={(e) => field("usesAccounting", e.target.value)}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition bg-white appearance-none ${
                  errors.usesAccounting ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              >
                <option value="">Select…</option>
                <option value="xero">Xero</option>
                <option value="quickbooks">QuickBooks</option>
                <option value="pennylane">Pennylane</option>
                <option value="other">Other software</option>
                <option value="none">None yet</option>
              </select>
              {errors.usesAccounting && <p className="text-red-500 text-xs mt-1">{errors.usesAccounting}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#111111] text-white font-medium py-3.5 rounded-xl hover:bg-[#333333] transition-colors disabled:opacity-60 mt-2"
            >
              {loading ? "Sending…" : "Get early access"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
