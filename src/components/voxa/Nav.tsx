"use client";

import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? "bg-white border-b border-[#EEEEEE] shadow-sm" : "bg-white border-b border-[#EEEEEE]"
      }`}
      style={{ padding: "16px 24px" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-bold text-[#111111] text-xl tracking-tight flex items-center gap-1.5"
          style={{ fontFamily: "Inter, system-ui, sans-serif", fontWeight: 700 }}
        >
          Voxa
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <rect x="1" y="7" width="2" height="4" rx="1" fill="#111111" />
            <rect x="5" y="4" width="2" height="10" rx="1" fill="#111111" />
            <rect x="9" y="2" width="2" height="14" rx="1" fill="#111111" />
            <rect x="13" y="5" width="2" height="8" rx="1" fill="#111111" />
          </svg>
        </button>

        {/* Center links */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Comment ça marche", id: "how-it-works" },
            { label: "Tarifs", id: "pricing" },
            { label: "FAQ", id: "faq" },
          ].map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-sm text-[#555555] hover:text-[#111111] transition-colors"
            >
              {label}
            </button>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => scrollTo("contact")}
          className="bg-[#111111] text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-[#333333] transition-colors"
        >
          Démarrer maintenant
        </button>
      </div>
    </nav>
  );
}
