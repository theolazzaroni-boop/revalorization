const testimonials = [
  {
    quote:
      "I dictated my first invoice from the job site, sitting in my van. It was in my accounting software before I got home.",
    name: "Thomas R.",
    role: "Self-employed plumber",
    initials: "TR",
  },
  {
    quote:
      "I used to spend 2 hours a week on quotes and invoices in Excel. With Voxa, it takes 10 minutes.",
    name: "Marie L.",
    role: "Independent HR consultant",
    initials: "ML",
  },
  {
    quote:
      "My accountant gets everything directly — no more chasing, no more forwarding PDFs. It just works.",
    name: "Karim B.",
    role: "SMB services founder",
    initials: "KB",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-14 px-6 bg-[#F5F5F5]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className="text-4xl font-bold text-[#111111] mb-4"
            style={{ fontFamily: "Inter, system-ui, sans-serif", letterSpacing: "-0.02em" }}
          >
            Early adopters love it
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 border border-[#EEEEEE] flex flex-col gap-5"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, s) => (
                  <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill="#111111">
                    <path d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.43L7 8.875l-3.09 1.625.59-3.43L2 4.635l3.455-.505L7 1z" />
                  </svg>
                ))}
              </div>

              <p className="text-[#333333] leading-relaxed text-[15px] flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#111111] text-white flex items-center justify-center text-xs font-bold">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-medium text-[#111111]">{t.name}</p>
                  <p className="text-xs text-[#888888]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
