"use client";

import { useState } from "react";

const AVG_MINUTES = 5;
const VOXA_MINUTES = 1;

const OPTIONS = [
  { label: "1 – 2", value: 1.5 },
  { label: "3 – 5", value: 4 },
  { label: "6 – 10", value: 8 },
  { label: "11 – 20", value: 15 },
  { label: "20 +", value: 25 },
];

export default function Calculator() {
  const [selected, setSelected] = useState(1);

  const perWeek = OPTIONS[selected].value;
  const minutesLostPerYear = perWeek * AVG_MINUTES * 52;
  const minutesVoxaPerYear = perWeek * VOXA_MINUTES * 52;
  const hoursLost = Math.round(minutesLostPerYear / 60);
  const hoursVoxa = Math.round(minutesVoxaPerYear / 60);
  const hoursSaved = hoursLost - hoursVoxa;
  const savedPct = Math.round(((minutesLostPerYear - minutesVoxaPerYear) / minutesLostPerYear) * 100);

  return (
    <section id="calculator" className="py-14 px-6 bg-white">
      <div className="max-w-2xl mx-auto">

        <div className="text-center mb-12">
          <h2
            className="text-4xl font-bold text-[#111111] mb-3"
            style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}
          >
            Et si ce temps travaillait pour vous ?
          </h2>
          <p className="text-[#666666] text-base">
            Chaque heure passée sur l'administratif est une heure de moins sur le terrain.<br />
            Voyez ce que Voxa libère chaque année.
          </p>
        </div>

        {/* Sélecteur */}
        <p className="text-center text-sm font-medium text-[#333333] mb-4">
          Combien de devis et factures émettez-vous chaque semaine ?
        </p>
        <div className="flex justify-center gap-2 flex-wrap mb-10">
          {OPTIONS.map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                selected === i
                  ? "bg-[#111111] text-white border-[#111111]"
                  : "bg-white text-[#333333] border-[#D0D0D0] hover:border-[#999999]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Résultat */}
        <div className="bg-[#F7F7F7] rounded-2xl p-8">
          <div className="grid grid-cols-2 gap-6">

            {/* Aujourd'hui */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#999999] mb-5">
                Aujourd'hui
              </p>
              <p className="text-5xl font-bold text-[#111111]" style={{ letterSpacing: "-0.03em" }}>
                {hoursLost}
                <span className="text-2xl font-semibold text-[#999999]"> h/an</span>
              </p>
              <p className="text-sm text-[#888888] mt-2">
                mobilisées sur l'administratif
              </p>
            </div>

            {/* Avec Voxa */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#999999] mb-5">
                Avec Voxa
              </p>
              <p className="text-5xl font-bold text-[#111111]" style={{ letterSpacing: "-0.03em" }}>
                {hoursVoxa}
                <span className="text-2xl font-semibold text-[#999999]"> h/an</span>
              </p>
              <p className="text-sm text-[#888888] mt-2">
                soit {hoursSaved}h libérées pour votre cœur de métier
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-5 flex items-center justify-between">
            <p className="text-xs text-[#BBBBBB]">
              Basé sur {AVG_MINUTES} min/doc aujourd'hui · {VOXA_MINUTES} min avec Voxa
            </p>
            <button
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="shrink-0 bg-[#111111] text-white text-xs font-medium px-4 py-2 rounded-lg hover:bg-[#333333] transition-colors ml-6"
            >
              Récupérer ce temps →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
