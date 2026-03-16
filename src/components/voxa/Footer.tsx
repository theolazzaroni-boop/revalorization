"use client";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111111] text-white px-6 py-16">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="font-bold text-xl mb-3 flex items-center gap-1.5">
              Voxa
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <rect x="1" y="7" width="2" height="4" rx="1" fill="white" />
                <rect x="5" y="4" width="2" height="10" rx="1" fill="white" />
                <rect x="9" y="2" width="2" height="14" rx="1" fill="white" />
                <rect x="13" y="5" width="2" height="8" rx="1" fill="white" />
              </svg>
            </div>
            <p className="text-[#888888] text-sm leading-relaxed">
              Devis et factures au rythme de votre chantier.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-xs uppercase tracking-widest text-[#555555] mb-4 font-medium">Navigation</p>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Tarifs", action: () => scrollTo("pricing") },
                { label: "FAQ", action: () => scrollTo("faq") },
                { label: "Contact", action: () => scrollTo("contact") },
              ].map(({ label, action }) => (
                <button
                  key={label}
                  onClick={action}
                  className="text-sm text-[#888888] hover:text-white transition-colors text-left"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs uppercase tracking-widest text-[#555555] mb-4 font-medium">Légal</p>
            <div className="flex flex-col gap-2.5">
              <a href="mailto:contact@voxa.fr" className="text-sm text-[#888888] hover:text-white transition-colors">
                contact@voxa.fr
              </a>
              {[
                { label: "Mentions légales", href: "/voxa/mentions-legales" },
                { label: "CGU", href: "/voxa/cgu" },
                { label: "Politique de confidentialité", href: "/voxa/confidentialite" },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-sm text-[#888888] hover:text-white transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#222222] pt-8 text-center">
          <p className="text-sm text-[#555555]">© 2025 Voxa. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
