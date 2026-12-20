import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { scryptSync } from "crypto";

const store = globalThis as typeof globalThis & { users?: Map<string, string> };
const users = (store.users ??= new Map<string, string>());
const hash = (password: string) =>
  scryptSync(password, "demo-salt", 32).toString("hex");

const handler = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, password: {}, mode: {} },
      authorize(c) {
        if (!c?.email || !c.password) return null;
        if (c.mode === "signup") {
          if (c.password.length < 6)
            throw new Error("Password must be 6+ characters");
          if (users.has(c.email))
            throw new Error("This email is already registered");
          users.set(c.email, hash(c.password));
        }
        if (users.get(c.email) !== hash(c.password)) return null;
        return { id: c.email, email: c.email };
      },
    }),
  ],
  pages: { signIn: "/login" },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
