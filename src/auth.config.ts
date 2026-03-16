import type { NextAuthConfig } from "next-auth";

// Config légère — Edge Runtime compatible (pas de Prisma, pas de Node.js pur)
export const authConfig = {
  pages: {
    signIn: "/login",
    verifyRequest: "/login/verify",
    error: "/login",
  },
  providers: [],
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const appPaths = [
        "/dashboard",
        "/devis",
        "/factures",
        "/clients",
        "/catalogue",
        "/parametres",
      ];
      const isAppRoute = appPaths.some((p) => nextUrl.pathname.startsWith(p));
      if (isAppRoute) return isLoggedIn;
      return true;
    },
  },
} satisfies NextAuthConfig;
