import React from "react";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  accent,
  children,
  sideTitle,
  sideBody,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  accent: "indigo" | "sky" | "emerald";
  children: React.ReactNode;
  sideTitle: string;
  sideBody: string;
}) {
  const gradientByAccent = {
    indigo: "from-indigo-600 to-cyan-600",
    sky: "from-sky-600 to-indigo-700",
    emerald: "from-emerald-600 to-cyan-700",
  } as const;

  return (
    <main className="portal-bg min-h-screen px-4 py-12 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/30 bg-white/75 shadow-[0_30px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/70 lg:grid-cols-2">
        <section className={`hidden bg-gradient-to-br ${gradientByAccent[accent]} p-10 text-white lg:block`}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">USCIS-Journey</p>
          <h1 className="mt-4 text-4xl font-extrabold">{sideTitle}</h1>
          <p className="mt-4 text-white/90">{sideBody}</p>
          <ul className="mt-8 space-y-3 text-sm text-white/90">
            <li>Enterprise-grade privacy and encrypted session handling</li>
            <li>Unified dashboard for cases, roadmap, and AI assistant</li>
            <li>Optimized for desktop, tablet, and mobile access</li>
          </ul>
        </section>

        <section className="p-6 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">{title}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
          <div className="mt-6">{children}</div>
        </section>
      </div>
    </main>
  );
}
