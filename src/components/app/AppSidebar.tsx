"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const NAV = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="1" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="9" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    label: "Devis",
    href: "/devis",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="1" width="10" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <line x1="5" y1="5" x2="9" y2="5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="5" y1="8" x2="9" y2="8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="5" y1="11" x2="7" y2="11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Factures",
    href: "/factures",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="1" width="10" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
        <line x1="5" y1="5" x2="11" y2="5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="5" y1="8" x2="11" y2="8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M5 11.5h2.5M8.5 10v3M7.5 11.5H10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Clients",
    href: "/clients",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.4" />
        <path d="M2 14c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Catalogue",
    href: "/catalogue",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="3" width="14" height="3" rx="1" stroke="currentColor" strokeWidth="1.4" />
        <rect x="1" y="8" width="14" height="3" rx="1" stroke="currentColor" strokeWidth="1.4" />
        <rect x="1" y="13" width="8" height="2" rx="1" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    ),
  },
];

type Props = {
  user: { name?: string | null; email?: string | null };
};

export default function AppSidebar({ user }: Props) {
  const pathname = usePathname();

  return (
    <aside className="w-56 shrink-0 bg-white border-r border-[#EEEEEE] flex flex-col min-h-screen">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-[#EEEEEE]">
        <Link href="/dashboard" className="flex items-center gap-1.5">
          <span className="font-bold text-base text-[#111111]">Voxa</span>
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <rect x="1" y="7" width="2" height="4" rx="1" fill="#111111" />
            <rect x="5" y="4" width="2" height="10" rx="1" fill="#111111" />
            <rect x="9" y="2" width="2" height="14" rx="1" fill="#111111" />
            <rect x="13" y="5" width="2" height="8" rx="1" fill="#111111" />
          </svg>
        </Link>
      </div>

      {/* CTA Nouveau devis */}
      <div className="px-3 pt-4 pb-3">
        <Link
          href="/devis/new"
          className="flex items-center justify-center gap-2 bg-[#111111] text-white text-xs font-medium py-2.5 px-3 rounded-xl hover:bg-[#333333] transition-colors w-full"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <rect x="3.5" y="0.5" width="2" height="6" rx="1" fill="white" />
            <path d="M1 4.5C1 6.43 2.57 8 4.5 8S8 6.43 8 4.5" stroke="white" strokeWidth="1" strokeLinecap="round" />
            <line x1="4.5" y1="8" x2="4.5" y2="9" stroke="white" strokeWidth="1" strokeLinecap="round" />
            <line x1="2" y1="11" x2="10" y2="11" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          Nouveau devis
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2">
        <ul className="space-y-0.5">
          {NAV.map(({ label, href, icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                    active
                      ? "bg-[#F5F5F5] text-[#111111] font-medium"
                      : "text-[#888888] hover:text-[#111111] hover:bg-[#F9F9F9]"
                  }`}
                >
                  <span className={active ? "text-[#111111]" : "text-[#AAAAAA]"}>{icon}</span>
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer user */}
      <div className="px-3 pb-4 border-t border-[#EEEEEE] pt-3">
        <Link
          href="/parametres"
          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors mb-1 ${
            pathname.startsWith("/parametres")
              ? "bg-[#F5F5F5] text-[#111111] font-medium"
              : "text-[#888888] hover:text-[#111111] hover:bg-[#F9F9F9]"
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
            <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.05 3.05l1.06 1.06M11.89 11.89l1.06 1.06M3.05 12.95l1.06-1.06M11.89 4.11l1.06-1.06" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          Paramètres
        </Link>

        <div className="px-3 py-2">
          <p className="text-xs text-[#444444] font-medium truncate">{user.name ?? user.email}</p>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="text-xs text-[#AAAAAA] hover:text-[#888888] transition-colors mt-0.5"
          >
            Se déconnecter
          </button>
        </div>
      </div>
    </aside>
  );
}
