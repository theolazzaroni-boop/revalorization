import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Voxa",
  description: "Devis et factures par dictée vocale",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
