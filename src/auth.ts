import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      githubId?: string | null;
      isAdmin: boolean;
    };
  }
}

function isAllowedAdmin(params: {
  githubId?: string | null;
  email?: string | null;
}): boolean {
  const allowedId = process.env.ADMIN_GITHUB_ID?.trim();
  const allowedEmail = process.env.ADMIN_GITHUB_EMAIL?.trim().toLowerCase();

  const hasValidId =
    Boolean(allowedId) && allowedId !== "12345678" && params.githubId === allowedId;
  const hasValidEmail =
    Boolean(allowedEmail) &&
    allowedEmail !== "email-github-anda@domain.com" &&
    params.email?.toLowerCase() === allowedEmail;

  return hasValidId || hasValidEmail;
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID ?? "",
      clientSecret: process.env.AUTH_GITHUB_SECRET ?? "",
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/admin",
    error: "/admin",
  },
  callbacks: {
    async signIn({ user, account, profile }) {
      const githubId =
        account?.providerAccountId ??
        (profile && "id" in profile ? String(profile.id) : null);
      const email =
        user.email ??
        (profile && "email" in profile && typeof profile.email === "string"
          ? profile.email
          : null);

      return isAllowedAdmin({ githubId, email });
    },
    async jwt({ token, account, profile }) {
      if (account?.providerAccountId) {
        token.githubId = account.providerAccountId;
      } else if (profile && "id" in profile) {
        token.githubId = String(profile.id);
      }

      token.isAdmin = isAllowedAdmin({
        githubId: typeof token.githubId === "string" ? token.githubId : null,
        email: typeof token.email === "string" ? token.email : null,
      });
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.githubId =
          typeof token.githubId === "string" ? token.githubId : null;
        session.user.isAdmin = Boolean(token.isAdmin);
      }
      return session;
    },
  },
});
