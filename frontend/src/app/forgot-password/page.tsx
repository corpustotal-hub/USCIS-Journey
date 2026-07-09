"use client";

import React from "react";
import Link from "next/link";
import { AuthShell } from "@/components/auth-shell";

export default function ForgotPasswordPage() {
  const [email, setEmail] = React.useState("applicant@uscis-journey.com");
  const [sent, setSent] = React.useState(false);

  return (
    <AuthShell
      eyebrow="Account Recovery"
      title="Forgot Password"
      subtitle="Enter your email to receive a reset link."
      accent="indigo"
      sideTitle="Secure Password Recovery"
      sideBody="We will send a reset link to the registered email and keep your session protections intact."
    >
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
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
          <button className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500">Send Reset Link</button>
        </form>

        {sent && <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">Reset instructions have been sent.</p>}

        <p className="mt-5 text-sm text-slate-600 dark:text-slate-300">
          Back to{" "}
          <Link href="/login" className="text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-300">Login</Link>
        </p>
    </AuthShell>
  );
}
