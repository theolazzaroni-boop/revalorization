const steps = [
  {
    number: "01",
    title: "Dictez",
    description: "Décrivez votre chantier à voix haute - client, prestations, montants. Exactement comme vous l'expliqueriez à quelqu'un.",
    icon: (
      <svg width="11" height="11" viewBox="0 0 10 10" fill="none">
        <rect x="3.5" y="0.5" width="3" height="6" rx="1.5" fill="white" />
        <path d="M1.5 5.5C1.5 7.43 3.07 9 5 9s3.5-1.57 3.5-3.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
        <line x1="5" y1="9" x2="5" y2="10" stroke="white" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Voxa rédige",
    description: "En quelques secondes, votre devis ou facture est structuré, chiffré et mis en forme - prêt à relire.",
    icon: (
      <svg width="11" height="11" viewBox="0 0 10 10" fill="none">
        <path d="M7 1L9 3L3.5 8.5L1 9L1.5 6.5L7 1Z" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Validez et envoyez",
    description: "Un coup d'œil pour confirmer, puis exportez vers Pennylane ou téléchargez le PDF. Zéro ressaisie.",
    icon: (
      <svg width="11" height="11" viewBox="0 0 10 10" fill="none">
        <rect x="1" y="0.5" width="6" height="8" rx="0.8" stroke="white" strokeWidth="0.9" />
        <line x1="2.5" y1="3" x2="6" y2="3" stroke="white" strokeWidth="0.8" strokeLinecap="round" />
        <line x1="2.5" y1="4.8" x2="6" y2="4.8" stroke="white" strokeWidth="0.8" strokeLinecap="round" />
        <line x1="2.5" y1="6.5" x2="4.5" y2="6.5" stroke="white" strokeWidth="0.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-14 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-4xl font-bold text-[#111111] mb-4"
            style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}
          >
            Simple comme bonjour.
          </h2>
          <p className="text-[#888888] text-lg">3 étapes. 2 minutes top chrono.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-4 h-px bg-[#EEEEEE] z-0" style={{ left: "calc(50% + 28px)", width: "calc(100% + 32px)" }} />
              )}
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 rounded-lg bg-[#111111] flex items-center justify-center shrink-0">
                    {step.icon}
                  </div>
                  <span className="text-sm font-mono text-[#BBBBBB] font-medium">{step.number}</span>
                </div>
                <h3 className="text-xl font-bold text-[#111111] mb-3">{step.title}</h3>
                <p className="text-[#666666] leading-relaxed text-[15px]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
