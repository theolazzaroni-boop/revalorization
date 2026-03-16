"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Est-ce que Voxa comprend tous les secteurs d'activité ?",
    a: "Oui. Voxa fonctionne pour n'importe quelle prestation : artisanat, BTP, conseil, commerce, services. Dès lors que vous pouvez la décrire à l'oral, Voxa peut générer le devis ou la facture.",
  },
  {
    q: "Mes données vocales sont-elles stockées ?",
    a: "L'audio est traité en temps réel pour la transcription, puis supprimé. Seule la transcription texte est conservée dans votre historique, que vous pouvez effacer à tout moment.",
  },
  {
    q: "L'IA peut-elle se tromper sur les montants ?",
    a: "Voxa vous présente toujours le devis ou la facture pour validation avant tout envoi. Vous avez le contrôle total - l'IA propose, vous validez.",
  },
  {
    q: "Faut-il obligatoirement Pennylane ?",
    a: "Non. Sans Pennylane, vous pouvez télécharger vos devis et factures en PDF et les transmettre comme vous le souhaitez. L'intégration Pennylane est un plus, pas une obligation.",
  },
  {
    q: "Comment fonctionne l'abonnement Voxa ?",
    a: "Abonnement mensuel, résiliable à tout moment depuis votre tableau de bord. Pas d'engagement, pas de frais cachés.",
  },
  {
    q: "Voxa peut-il gérer la TVA ?",
    a: "Oui. Lors de votre paramétrage initial, vous définissez votre régime TVA (20%, 10%, 5,5%, exonéré). Voxa applique automatiquement le bon taux à chaque devis et facture.",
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
            Questions fréquentes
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
