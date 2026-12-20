"use client";
import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const input =
  "w-full border-b border-[#5A698F] bg-transparent px-4 pb-4 outline-none focus:border-white";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    if (password !== form.get("repeat"))
      return setError("Passwords do not match");
    const result = await signIn("credentials", {
      email,
      password,
      mode: "signup",
      redirect: false,
    });
    if (result?.ok) return router.push("/");
    setError(result?.error ?? "Sign up failed");
  }

  return (
    <main className="flex flex-col items-center gap-14 px-6 py-12">
      <img src="/assets/logo.svg" alt="Logo" />
      <form
        onSubmit={submit}
        className="w-full max-w-sm space-y-6 rounded-2xl bg-[#161D2F] p-8"
      >
        <h1 className="text-3xl font-light">Sign Up</h1>
        <input
          className={input}
          name="email"
          type="email"
          placeholder="Email address"
          required
        />
        <input
          className={input}
          name="password"
          type="password"
          placeholder="Password"
          required
        />
        <input
          className={input}
          name="repeat"
          type="password"
          placeholder="Repeat password"
          required
        />
        {error && (
          <p role="alert" className="text-sm text-[#FC4747]">
            {error}
          </p>
        )}
        <button className="w-full rounded-md bg-[#FC4747] py-3 hover:bg-white hover:text-[#161D2F]">
          Create an account
        </button>
        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link className="text-[#FC4747]" href="/login">
            Login
          </Link>
        </p>
      </form>
    </main>
  );
}
