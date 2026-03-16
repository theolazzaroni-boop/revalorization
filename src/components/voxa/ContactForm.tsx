"use client";

import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  company: string;
  sector: string;
  invoicesPerMonth: string;
  usesPennylane: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    sector: "",
    invoicesPerMonth: "",
    usesPennylane: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Errors = {};
    if (!form.name.trim()) newErrors.name = "Ce champ est obligatoire pour vous recontacter.";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Ce champ est obligatoire pour vous recontacter.";
    if (!form.company.trim()) newErrors.company = "Ce champ est obligatoire pour vous recontacter.";
    if (!form.sector) newErrors.sector = "Ce champ est obligatoire pour vous recontacter.";
    if (!form.invoicesPerMonth) newErrors.invoicesPerMonth = "Ce champ est obligatoire pour vous recontacter.";
    if (!form.usesPennylane) newErrors.usesPennylane = "Ce champ est obligatoire pour vous recontacter.";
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
        body: JSON.stringify(form),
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
            <h3 className="text-2xl font-bold text-[#111111] mb-3">C&apos;est noté !</h3>
            <p className="text-[#666666] leading-relaxed">
              Merci ! Nous vous recontactons dans les 24h. Vous recevrez un email de confirmation dans quelques minutes.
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
            Dictez votre premier devis aujourd&apos;hui
          </h2>
          <p className="text-[#888888]">
            Rejoignez la communauté d&apos;entrepreneurs qui utilisent Voxa tous les jours. On vous recontacte dans la journée.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-10 border border-[#EEEEEE]" style={{ borderRadius: "16px" }}>
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="voxa-name" className="block text-sm font-medium text-[#333333] mb-1.5">
                Prénom et nom <span aria-hidden="true">*</span>
              </label>
              <input
                id="voxa-name"
                type="text"
                value={form.name}
                onChange={(e) => field("name", e.target.value)}
                placeholder="Jean Aubert"
                aria-required="true"
                aria-describedby={errors.name ? "error-name" : undefined}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition ${
                  errors.name ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              />
              {errors.name && <p id="error-name" className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="voxa-email" className="block text-sm font-medium text-[#333333] mb-1.5">
                Email professionnel <span aria-hidden="true">*</span>
              </label>
              <input
                id="voxa-email"
                type="email"
                value={form.email}
                onChange={(e) => field("email", e.target.value)}
                placeholder="jean-aubert@gmail.com"
                aria-required="true"
                aria-describedby={errors.email ? "error-email" : undefined}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition ${
                  errors.email ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              />
              {errors.email && <p id="error-email" className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            {/* Company */}
            <div>
              <label htmlFor="voxa-company" className="block text-sm font-medium text-[#333333] mb-1.5">
                Nom de l&apos;entreprise <span aria-hidden="true">*</span>
              </label>
              <input
                id="voxa-company"
                type="text"
                value={form.company}
                onChange={(e) => field("company", e.target.value)}
                placeholder="Aubert Toiture"
                aria-required="true"
                aria-describedby={errors.company ? "error-company" : undefined}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition ${
                  errors.company ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              />
              {errors.company && <p id="error-company" className="text-red-500 text-xs mt-1">{errors.company}</p>}
            </div>

            {/* Sector */}
            <div>
              <label htmlFor="voxa-sector" className="block text-sm font-medium text-[#333333] mb-1.5">
                Secteur d&apos;activité <span aria-hidden="true">*</span>
              </label>
              <select
                id="voxa-sector"
                value={form.sector}
                onChange={(e) => field("sector", e.target.value)}
                aria-required="true"
                aria-describedby={errors.sector ? "error-sector" : undefined}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition bg-white appearance-none ${
                  errors.sector ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              >
                <option value="">Sélectionner…</option>
                <option value="btp">BTP / Artisanat</option>
                <option value="commerce">Commerce / Distribution</option>
                <option value="services-b2b">Services aux entreprises</option>
                <option value="sante">Santé / Bien-être</option>
                <option value="restauration">Restauration / Hôtellerie</option>
                <option value="transport">Transport / Logistique</option>
                <option value="immobilier">Immobilier</option>
                <option value="conseil">Conseil / Freelance</option>
                <option value="autre">Autre</option>
              </select>
              {errors.sector && (
                <p id="error-sector" className="text-red-500 text-xs mt-1">{errors.sector}</p>
              )}
            </div>

            {/* Invoices per month */}
            <div>
              <label htmlFor="voxa-invoices" className="block text-sm font-medium text-[#333333] mb-1.5">
                Devis et factures par mois <span aria-hidden="true">*</span>
              </label>
              <select
                id="voxa-invoices"
                value={form.invoicesPerMonth}
                onChange={(e) => field("invoicesPerMonth", e.target.value)}
                aria-required="true"
                aria-describedby={errors.invoicesPerMonth ? "error-invoices" : undefined}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition bg-white appearance-none ${
                  errors.invoicesPerMonth ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              >
                <option value="">Sélectionner…</option>
                <option value="<10">&lt; 10</option>
                <option value="10-30">10–30</option>
                <option value="30-50">30–50</option>
                <option value="50+">50+</option>
              </select>
              {errors.invoicesPerMonth && (
                <p id="error-invoices" className="text-red-500 text-xs mt-1">{errors.invoicesPerMonth}</p>
              )}
            </div>

            {/* Pennylane */}
            <div>
              <label htmlFor="voxa-pennylane" className="block text-sm font-medium text-[#333333] mb-1.5">
                Utilisez-vous Pennylane ? <span aria-hidden="true">*</span>
              </label>
              <select
                id="voxa-pennylane"
                value={form.usesPennylane}
                onChange={(e) => field("usesPennylane", e.target.value)}
                aria-required="true"
                aria-describedby={errors.usesPennylane ? "error-pennylane" : undefined}
                className={`w-full border rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[#111111] transition bg-white appearance-none ${
                  errors.usesPennylane ? "border-red-400" : "border-[#DDDDDD]"
                }`}
              >
                <option value="">Sélectionner…</option>
                <option value="yes">Oui</option>
                <option value="no">Non</option>
                <option value="other">Autre logiciel</option>
              </select>
              {errors.usesPennylane && (
                <p id="error-pennylane" className="text-red-500 text-xs mt-1">{errors.usesPennylane}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#111111] text-white font-medium py-3.5 rounded-xl hover:bg-[#333333] transition-colors disabled:opacity-60 mt-2"
            >
              {loading ? "Envoi en cours…" : "Démarrer maintenant"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
