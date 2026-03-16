import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session!.user!.id!;

  const company = await prisma.company.findUnique({
    where: { userId },
    include: {
      quotes: {
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { client: true },
      },
      invoices: {
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { client: true },
      },
    },
  });

  const quoteCount = company ? await prisma.quote.count({ where: { companyId: company.id } }) : 0;
  const invoiceCount = company ? await prisma.invoice.count({ where: { companyId: company.id } }) : 0;

  const STATUS_LABEL: Record<string, string> = {
    DRAFT: "Brouillon",
    SENT: "Envoyé",
    ACCEPTED: "Accepté",
    REFUSED: "Refusé",
    EXPIRED: "Expiré",
    PAID: "Payé",
    OVERDUE: "En retard",
    CANCELLED: "Annulé",
  };

  const STATUS_COLOR: Record<string, string> = {
    DRAFT: "bg-[#F5F5F5] text-[#888888]",
    SENT: "bg-blue-50 text-blue-600",
    ACCEPTED: "bg-green-50 text-green-600",
    REFUSED: "bg-red-50 text-red-600",
    EXPIRED: "bg-orange-50 text-orange-600",
    PAID: "bg-green-50 text-green-600",
    OVERDUE: "bg-red-50 text-red-600",
    CANCELLED: "bg-[#F5F5F5] text-[#888888]",
  };

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1
          className="text-2xl font-bold text-[#111111] mb-1"
          style={{ letterSpacing: "-0.02em" }}
        >
          Bonjour 👋
        </h1>
        <p className="text-sm text-[#888888]">
          {company ? company.name : "Complétez vos informations entreprise pour commencer."}
        </p>
      </div>

      {/* Setup banner si pas de company */}
      {!company && (
        <div className="bg-[#111111] text-white rounded-2xl p-6 mb-8 flex items-center justify-between">
          <div>
            <p className="font-semibold mb-1">Configurez votre entreprise</p>
            <p className="text-sm text-white/70">
              Ajoutez vos informations pour générer vos premiers devis.
            </p>
          </div>
          <Link
            href="/parametres"
            className="shrink-0 bg-white text-[#111111] text-sm font-medium px-4 py-2 rounded-xl hover:bg-[#F0F0F0] transition-colors"
          >
            Configurer →
          </Link>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white border border-[#EEEEEE] rounded-2xl p-5">
          <p className="text-xs text-[#888888] mb-1">Devis</p>
          <p className="text-3xl font-bold text-[#111111]" style={{ letterSpacing: "-0.02em" }}>
            {quoteCount}
          </p>
        </div>
        <div className="bg-white border border-[#EEEEEE] rounded-2xl p-5">
          <p className="text-xs text-[#888888] mb-1">Factures</p>
          <p className="text-3xl font-bold text-[#111111]" style={{ letterSpacing: "-0.02em" }}>
            {invoiceCount}
          </p>
        </div>
      </div>

      {/* CTA Nouveau devis */}
      <Link
        href="/devis/new"
        className="flex items-center gap-3 bg-[#111111] text-white rounded-2xl p-5 mb-8 hover:bg-[#222222] transition-colors group"
      >
        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="5" y="1" width="3" height="9" rx="1.5" fill="white" />
            <path d="M1.5 7C1.5 10.59 4.69 13.5 8.5 13.5S15.5 10.59 15.5 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="8.5" y1="13.5" x2="8.5" y2="15.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="3" y1="17" x2="14" y2="17" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div>
          <p className="font-semibold text-sm">Créer un nouveau devis</p>
          <p className="text-xs text-white/60">Dictez, Voxa rédige</p>
        </div>
        <span className="ml-auto text-white/40 group-hover:text-white/70 transition-colors">→</span>
      </Link>

      {/* Derniers devis */}
      <div className="bg-white border border-[#EEEEEE] rounded-2xl overflow-hidden mb-6">
        <div className="px-5 py-4 border-b border-[#EEEEEE] flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#111111]">Derniers devis</h2>
          <Link href="/devis" className="text-xs text-[#888888] hover:text-[#111111] transition-colors">
            Voir tout →
          </Link>
        </div>
        {company?.quotes.length ? (
          <ul className="divide-y divide-[#F5F5F5]">
            {company.quotes.map((q) => (
              <li key={q.id}>
                <Link
                  href={`/devis/${q.id}`}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-[#FAFAFA] transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-[#111111]">{q.number}</p>
                    <p className="text-xs text-[#888888]">{q.client?.name ?? "Sans client"}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-[#111111]">
                      {q.totalTTC.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })}
                    </span>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${STATUS_COLOR[q.status]}`}>
                      {STATUS_LABEL[q.status]}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="px-5 py-10 text-center">
            <p className="text-sm text-[#BBBBBB]">Aucun devis pour l&apos;instant.</p>
            <Link href="/devis/new" className="text-sm text-[#111111] underline underline-offset-4 mt-2 inline-block">
              Créer le premier →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
