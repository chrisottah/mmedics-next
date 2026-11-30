"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

const field = "mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-sm text-text focus:border-gold-deep focus:outline-none";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const { signIn, register } = useStore();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const isLogin = mode === "login";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setError(null);
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email")), password = String(f.get("password"));
    const err = isLogin ? await signIn(email, password) : await register(String(f.get("name")), email, password);
    setBusy(false);
    if (err) setError(err); else router.push("/account");
  }

  return (
    <section className="mx-auto max-w-md px-6 pb-28 pt-40">
      <h1 className="font-serif text-5xl font-light text-navy">{isLogin ? "Sign in" : "Create your account"}</h1>
      <p className="mt-4 text-text/70">{isLogin ? "Open your library and pick up your workbook where you stopped." : "Keep your workbooks and progress in one place."}</p>
      <form onSubmit={submit} className="mt-10 space-y-5">
        {!isLogin && <div><label htmlFor="name" className="text-sm text-navy">Your name</label><input id="name" name="name" required className={field} /></div>}
        <div><label htmlFor="email" className="text-sm text-navy">Email address</label><input id="email" name="email" type="email" required autoComplete="email" className={field} /></div>
        <div><label htmlFor="password" className="text-sm text-navy">Password</label><input id="password" name="password" type="password" required autoComplete={isLogin ? "current-password" : "new-password"} className={field} /></div>
        {error && <p role="alert" className="border-l-2 border-red-700 pl-3 text-sm text-red-800">{error}</p>}
        <button disabled={busy} className="w-full bg-navy px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-deep disabled:opacity-50">{isLogin ? "Sign in" : "Create account"}</button>
      </form>
      <p className="mt-6 text-sm text-text/70">
        {isLogin ? "New here? " : "Already have an account? "}
        <Link href={isLogin ? "/register" : "/login"} className="border-b border-gold pb-0.5 text-navy">{isLogin ? "Create an account" : "Sign in"}</Link>
      </p>
      <p className="mt-10 text-xs text-text/50">Prototype: accounts are saved in this browser only.</p>
    </section>
  );
}
