import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import jwt from "jsonwebtoken";
import GithubProvider from "next-auth/providers/github"

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async jwt({ token, account }) {
        if (account) {
          token.accessToken = jwt.sign(
            { email: token.email, name: token.name },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
          );
        }
        return token;
      },
    async session({ session, token }) {
      session.user.id = token.sub; // Attach user ID to session
      return session;
    },
  },
  session: {
    strategy: "jwt", // Recommended since you're not using a database
  },
});

export { handler as GET, handler as POST };
