import Link from "next/link";

export default function VerifyPage() {
  return (
    <div
      className="min-h-screen bg-white flex items-center justify-center px-6"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      <div className="w-full max-w-sm text-center">
        {/* Icône email */}
        <div className="w-14 h-14 rounded-2xl bg-[#F5F5F5] flex items-center justify-center mx-auto mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="4" width="20" height="16" rx="2" stroke="#111111" strokeWidth="1.5" />
            <path d="M2 8l10 6 10-6" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>

        <h1
          className="text-2xl font-bold text-[#111111] mb-2"
          style={{ letterSpacing: "-0.02em" }}
        >
          Vérifiez votre boîte mail
        </h1>
        <p className="text-sm text-[#888888] mb-8 leading-relaxed">
          Un lien de connexion vous a été envoyé.<br />
          Cliquez dessus pour accéder à Voxa.
        </p>

        <p className="text-xs text-[#BBBBBB]">
          Pas reçu ?{" "}
          <Link href="/login" className="underline hover:text-[#888888] transition-colors">
            Renvoyer un lien
          </Link>
        </p>
      </div>
    </div>
  );
}
