"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setError("");

    const result = await signIn("resend", {
      email,
      redirect: false,
    });

    if (result?.error) {
      setError("Une erreur est survenue. Réessayez.");
      setLoading(false);
    } else {
      window.location.href = "/login/verify";
    }
  }

  return (
    <div
      className="min-h-screen bg-white flex items-center justify-center px-6"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10 justify-center">
          <span className="font-bold text-xl text-[#111111]">Voxa</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <rect x="1" y="7" width="2" height="4" rx="1" fill="#111111" />
            <rect x="5" y="4" width="2" height="10" rx="1" fill="#111111" />
            <rect x="9" y="2" width="2" height="14" rx="1" fill="#111111" />
            <rect x="13" y="5" width="2" height="8" rx="1" fill="#111111" />
          </svg>
        </div>

        <h1
          className="text-2xl font-bold text-[#111111] mb-2 text-center"
          style={{ letterSpacing: "-0.02em" }}
        >
          Connexion
        </h1>
        <p className="text-sm text-[#888888] mb-8 text-center">
          Entrez votre email — on vous envoie un lien de connexion.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#444444] mb-1.5">
              Email professionnel
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jean@monentreprise.fr"
              required
              className="w-full border border-[#E0E0E0] rounded-xl px-4 py-3 text-sm text-[#111111] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[#111111] transition-colors"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !email}
            className="w-full bg-[#111111] text-white font-medium py-3 rounded-xl text-sm hover:bg-[#333333] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? "Envoi en cours…" : "Recevoir le lien de connexion"}
          </button>
        </form>

        <p className="text-xs text-[#BBBBBB] text-center mt-6">
          Pas de mot de passe. Lien valable 10 minutes.
        </p>
      </div>
    </div>
  );
}
