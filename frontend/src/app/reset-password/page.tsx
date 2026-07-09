"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthShell } from "@/components/auth-shell";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = React.useState("Password123!");
  const [confirm, setConfirm] = React.useState("Password123!");
  const [error, setError] = React.useState<string | null>(null);

  return (
    <AuthShell
      eyebrow="Security"
      title="Reset Password"
      subtitle="Create a strong new password."
      accent="emerald"
      sideTitle="Protect Your Account"
      sideBody="Use a unique password with letters, numbers, and symbols. Changes apply instantly after confirmation."
    >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (password !== confirm) {
              setError("Passwords do not match.");
              return;
            }
            setError(null);
            router.push("/login");
          }}
        >
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            New Password
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm outline-none ring-indigo-500 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Confirm Password
            <input
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              type="password"
              required
              className="mt-1 w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm outline-none ring-indigo-500 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900"
            />
          </label>
          {error && <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">{error}</p>}
          <button className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">Save New Password</button>
        </form>

        <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">
          Return to{" "}
          <Link href="/login" className="text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-300">Login</Link>
        </p>
    </AuthShell>
  );
}
