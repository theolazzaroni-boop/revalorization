"use client";

import { useEffect, useMemo, useState } from "react";

const TRANSCRIPT_TEXT =
  "Alors voilà, je fais un devis pour monsieur Lefebvre, il est à Bordeaux. On lui pose une douche à l'italienne, j'ai le receveur à trois cent vingt euros. Pour le carrelage, y'a huit mètres carrés au sol et vingt-deux aux murs, ça fait quatre cent quatre-vingts et mille cent. La pose des deux je mets mille huit cents. Et la plomberie avec les finitions, neuf cent cinquante. TVA à dix pourcent, validité trente jours, voilà c'est bon.";

const INVOICE_LINES = [
  { label: "Client", value: "M. Lefebvre - Bordeaux (33)" },
  { label: "Receveur douche à l'italienne", value: "320,00 €" },
  { label: "Carrelage sol (8 m²)", value: "480,00 €" },
  { label: "Carrelage mural (22 m²)", value: "1 100,00 €" },
  { label: "Pose carrelage sol + mur", value: "1 800,00 €" },
  { label: "Plomberie & finitions", value: "950,00 €" },
  { label: "Total HT", value: "4 650,00 €" },
  { label: "TVA 10%", value: "465,00 €" },
  { label: "Total TTC", value: "5 115,00 €" },
];

function formatDateFR(d: Date) {
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

type Step = 1 | 2 | 3 | 4; // 1=wave, 2=transcript, 3=invoice, 4=done

export default function Hero() {
  const today = useMemo(() => formatDateFR(new Date()), []);
  const [step, setStep] = useState<Step>(1);
  const [transcriptChars, setTranscriptChars] = useState(0);
  const [invoiceLines, setInvoiceLines] = useState(0);
  const [showBadge, setShowBadge] = useState(false);

  useEffect(() => {
    let mounted = true;
    const delay = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

    (async () => {
      // Phase 1 — dictée vocale (2.5s)
      await delay(800);
      if (!mounted) return;

      // Phase 2 — transcript typewriter
      setStep(2);
      for (let i = 1; i <= TRANSCRIPT_TEXT.length; i++) {
        await delay(8);
        if (!mounted) return;
        setTranscriptChars(i);
      }
      await delay(200);
      if (!mounted) return;

      // Phase 3 — invoice lines appear
      setStep(3);
      for (let l = 1; l <= INVOICE_LINES.length; l++) {
        await delay(120);
        if (!mounted) return;
        setInvoiceLines(l);
      }
      await delay(150);
      if (!mounted) return;

      // Phase 4 — badge + done
      setShowBadge(true);
      setStep(4);
      // no loop
    })();

    return () => { mounted = false; };
  }, []);

  return (
    <section className="pt-28 pb-12 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — Text */}
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 bg-[#F5F5F5] rounded-full px-4 py-1.5 text-sm text-[#555555] mb-8">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse inline-block" />
              Accès anticipé - Plus que 8 places disponibles
            </div>

            <h1
              className="text-5xl font-bold text-[#111111] leading-tight mb-6"
              style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}
            >
              Devis, factures -
              <br />
              dictez, Voxa rédige.
            </h1>

            <p className="text-lg text-[#555555] mb-10 leading-relaxed">
              Voxa transforme votre voix en devis ou facture professionnelle - et l&apos;envoie directement dans Pennylane ou en PDF.
              Zéro saisie. Zéro oubli.
            </p>

            <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-[#111111] text-white font-medium px-7 py-3.5 rounded-xl hover:bg-[#333333] transition-colors text-base"
              >
                Dictez mon premier devis
              </button>
              <button
                onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
                className="text-[#111111] underline underline-offset-4 text-base hover:text-[#555555] transition-colors self-center"
              >
                Voir comment ça marche ↓
              </button>
            </div>

            <p className="text-sm text-[#999999]">
              2 minutes pour s&apos;inscrire - On vous rappelle sous 24h
            </p>
            <p className="text-sm text-[#BBBBBB] mt-1"></p>
          </div>

          {/* Right — Cascading animation (fixed height = prevents layout shift) */}
          <div className="flex flex-col gap-3 select-none" style={{ height: "800px", overflow: "hidden" }}>

            {/* Step 1 — Dictée vocale (top-left) */}
            <div className="self-center w-[90%] bg-white rounded-xl border border-[#EEEEEE] p-4 shadow-sm anim-slide-in">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-md bg-[#111111] flex items-center justify-center shrink-0">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <rect x="3.5" y="0.5" width="3" height="6" rx="1.5" fill="white" />
                    <path d="M1.5 5.5C1.5 7.43 3.07 9 5 9s3.5-1.57 3.5-3.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
                    <line x1="5" y1="9" x2="5" y2="10" stroke="white" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="text-xs font-medium text-[#888888]">Dictée vocale</span>
                {step === 1 ? (
                  <span className="ml-auto flex items-center gap-1 text-[10px] text-[#888888]">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    En cours
                  </span>
                ) : (
                  <span className="ml-auto flex items-center gap-1 text-[10px] text-green-600 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    Terminée
                  </span>
                )}
              </div>
              <div className={`flex items-end gap-0.5 h-8${step === 1 ? " wave-playing" : ""}`}>
                {[3, 6, 10, 7, 12, 14, 9, 13, 8, 5, 11, 9, 4, 13, 7, 11, 3, 8, 6, 12].map((h, i) => (
                  <div
                    key={i}
                    className="wave-bar flex-1 bg-[#111111] rounded-full"
                    style={{
                      height: `${h * 2}px`,
                      opacity: step >= 2 ? 0.2 : 1,
                      transition: "opacity 0.8s ease",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Arrow 1 */}
            <div
              className="self-center text-[#CCCCCC] text-xs anim-fade-in"
              style={{ opacity: step >= 2 ? 1 : 0, transition: "opacity 0.4s ease" }}
            >
              ↓
            </div>

            {/* Step 2 — Transcription (center) */}
            <div
              className={`self-center w-[90%] bg-white rounded-xl border border-[#EEEEEE] p-4 shadow-sm${step >= 2 ? " anim-slide-in" : ""}`}
              style={{ opacity: step >= 2 ? 1 : 0, transition: "opacity 0.4s ease", pointerEvents: step >= 2 ? "auto" : "none" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-5 h-5 rounded-md bg-[#111111] flex items-center justify-center shrink-0">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M7 1L9 3L3.5 8.5L1 9L1.5 6.5L7 1Z" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-xs font-medium text-[#888888]">Transcription</span>
              </div>
              <div className="font-mono text-xs text-[#444444] leading-relaxed" style={{ minHeight: "36px" }}>
                {TRANSCRIPT_TEXT.slice(0, transcriptChars)}
                {step === 2 && (
                  <span className="inline-block w-0.5 h-3 bg-[#555555] animate-pulse ml-0.5 align-middle" />
                )}
              </div>
            </div>

            {/* Arrow 2 */}
            <div
              className="self-center text-[#CCCCCC] text-xs"
              style={{ opacity: step >= 3 ? 1 : 0, transition: "opacity 0.4s ease" }}
            >
              ↓
            </div>

            {/* Step 3 — Facture (bottom-right) */}
            <div
              className={`self-center w-[90%] bg-white rounded-xl border border-[#EEEEEE] overflow-hidden shadow-sm${step >= 3 ? " anim-slide-in" : ""}`}
              style={{ opacity: step >= 3 ? 1 : 0, transition: "opacity 0.4s ease", pointerEvents: step >= 3 ? "auto" : "none" }}
            >
              <div className="bg-[#111111] px-4 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-white/20 flex items-center justify-center">
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                      <rect x="1" y="0.5" width="5.5" height="7" rx="0.8" stroke="white" strokeWidth="0.9"/>
                      <line x1="2.5" y1="3" x2="5.5" y2="3" stroke="white" strokeWidth="0.8" strokeLinecap="round"/>
                      <line x1="2.5" y1="4.5" x2="5.5" y2="4.5" stroke="white" strokeWidth="0.8" strokeLinecap="round"/>
                      <line x1="2.5" y1="6" x2="4.5" y2="6" stroke="white" strokeWidth="0.8" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <span className="text-white text-[10px] font-medium">DEVIS #2026-031</span>
                </div>
                <span className="text-white/50 text-[10px]">{today}</span>
              </div>
              <div className="divide-y divide-[#F7F7F7]">
                {INVOICE_LINES.slice(0, invoiceLines).map((line, i) => (
                  <div key={i} className="flex justify-between px-4 py-1.5 text-xs anim-fade-in">
                    <span className="text-[#999999]">{line.label}</span>
                    <span className={`font-medium ${i === INVOICE_LINES.length - 1 ? "text-[#111111]" : "text-[#444444]"}`}>
                      {line.value}
                    </span>
                  </div>
                ))}
              </div>

              {showBadge && (
                <div className="px-4 pt-3 pb-3 bg-[#F9F9F9] border-t border-[#EEEEEE] anim-fade-in">
                  <p className="text-[10px] text-[#888888] mb-2">Devis prêt · choisissez votre export</p>
                  <div className="flex gap-2">
                    <button className="flex-1 text-[10px] border border-[#E0E0E0] px-2.5 py-1.5 rounded-md text-[#555555] bg-white flex items-center justify-center gap-1.5">
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M1 7v1.5a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 .5-.5V7M5 1v5.5M3 4.5l2 2 2-2" stroke="#555" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Exporter en PDF
                    </button>
                    <button className="flex-1 text-[10px] bg-[#111111] text-white px-2.5 py-1.5 rounded-md flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
                      Envoyer sur Pennylane
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .wave-playing .wave-bar { animation: wave-bar 0.7s ease-in-out infinite; }
        ${Array.from({ length: 20 }, (_, i) =>
          `.wave-playing .wave-bar:nth-child(${i + 1}) { animation-delay: ${(i * 0.05).toFixed(2)}s; }`
        ).join("\n        ")}
        @keyframes wave-bar {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1); }
        }
        .anim-slide-in { animation: slideIn 0.45s ease-out both; }
        .anim-fade-in  { animation: fadeIn  0.3s  ease-out both; }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
