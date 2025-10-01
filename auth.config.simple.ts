import type { NextAuthOptions } from "next-auth";
import GitHub from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  providers: [
    GitHub({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
  pages: {
    signIn: "/login",
  },
  debug: process.env.NODE_ENV === "development",
  callbacks: {
    async signIn() {
      // console.log("SignIn callback:", { user, account, profile });
      return true;
    },
    async session({ session }) {
      // console.log("Session callback:", { session, token });
      return session;
    },
  },
};
