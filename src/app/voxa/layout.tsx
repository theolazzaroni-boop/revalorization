import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Voxa — Devis vocaux pour TPE/PME | Dictez, facturez",
  description:
    "Voxa transforme votre voix en facture professionnelle en 3 minutes. Compatible Pennylane. Essai gratuit. Idéal pour artisans, consultants et dirigeants de PME.",
  openGraph: {
    title: "Voxa — Dictez votre facture, elle est prête en 3 minutes",
    description:
      "Plus de saisie manuelle. Parlez, Voxa génère la facture et l'envoie dans Pennylane.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function VoxaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
