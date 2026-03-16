import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Voxa — Voice quotes & invoices for small businesses | Dictate, done.",
  description:
    "Voxa turns your voice into a professional quote or invoice in seconds. No typing, no forgetting. Export to PDF or sync with your accounting software.",
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return children;
}
