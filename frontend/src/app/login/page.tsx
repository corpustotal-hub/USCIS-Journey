"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";

export default function LoginPage() {
  const router = useRouter();
  const [nextPath, setNextPath] = React.useState("/dashboard");
  const [email, setEmail] = React.useState("applicant@uscis-journey.com");
  const [password, setPassword] = React.useState("Password123!");
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = params.get("next");
    if (next) {
      setNextPath(next);
    }
  }, []);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({ message: "Login failed." }));
      setError(data.message ?? "Login failed.");
      setLoading(false);
      return;
    }

    router.push(nextPath);
    router.refresh();
  };

  return (
    <AuthShell
      eyebrow="Welcome Back"
      title="Login"
      subtitle="Sign in to continue your USCIS journey."
      accent="indigo"
      sideTitle="Secure Access"
      sideBody="One secure workspace for your immigration journey, timelines, forms, and legal guidance."
    >
          <form className="space-y-4" onSubmit={onSubmit} aria-label="Login form">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Email
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm outline-none ring-indigo-500 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Password
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                aria-label="Password"
                required
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm outline-none ring-indigo-500 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900"
              />
            </label>

            {error && <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between text-sm">
            <Link href="/forgot-password" className="text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-300">Forgot password?</Link>
            <Link href="/signup" className="text-slate-600 transition hover:text-slate-800 dark:text-slate-300">Create account</Link>
          </div>
    </AuthShell>
  );
}
