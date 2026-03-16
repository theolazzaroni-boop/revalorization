import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

// Middleware Edge-compatible : vérifie le JWT sans toucher à Prisma
export default NextAuth(authConfig).auth;

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/devis/:path*",
    "/factures/:path*",
    "/clients/:path*",
    "/catalogue/:path*",
    "/parametres/:path*",
  ],
};
