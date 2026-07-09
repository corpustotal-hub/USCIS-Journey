"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  Building2,
  CircleHelp,
  ClipboardList,
  Crown,
  FileText,
  Gem,
  LayoutDashboard,
  ListTree,
  LogOut,
  Menu,
  MonitorCheck,
  Route,
  Scale,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  SunMoon,
  TriangleAlert,
  User,
  X,
  type LucideIcon,
} from "lucide-react";

type IconName =
  | "dashboard"
  | "cases"
  | "timeline"
  | "documents"
  | "forms"
  | "notifications"
  | "roadmap"
  | "guide"
  | "office"
  | "law"
  | "coach"
  | "assistant"
  | "settings"
  | "help"
  | "premium"
  | "admin"
  | "search"
  | "logout"
  | "theme"
  | "alert"
  | "chart"
  | "spark"
  | "menu"
  | "close"
  | "user";

const iconMap: Record<IconName, LucideIcon> = {
  dashboard: LayoutDashboard,
  cases: BriefcaseBusiness,
  timeline: ListTree,
  documents: FileText,
  forms: ClipboardList,
  notifications: Bell,
  roadmap: Route,
  guide: BookOpen,
  office: Building2,
  law: Scale,
  coach: MonitorCheck,
  assistant: Bot,
  settings: Settings,
  help: CircleHelp,
  premium: Crown,
  admin: ShieldCheck,
  search: Search,
  logout: LogOut,
  theme: SunMoon,
  alert: TriangleAlert,
  chart: BarChart3,
  spark: Sparkles,
  menu: Menu,
  close: X,
  user: User,
};

export function AppIcon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  const Icon = iconMap[name] ?? Gem;
  return <Icon className={className} strokeWidth={1.8} aria-hidden />;
}

export function GlassCard({ children, className = "", role }: { children: React.ReactNode; className?: string; role?: string }) {
  return (
    <motion.article
      role={role}
      className={`glass-card rounded-3xl p-5 ${className}`}
      whileHover={{ y: -2 }}
    >
      {children}
    </motion.article>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
      {subtitle ? <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{subtitle}</p> : null}
    </div>
  );
}

export function MetricCard({
  label,
  value,
  trend,
  icon,
}: {
  label: string;
  value: string;
  trend: string;
  icon: IconName;
}) {
  const positive = trend.trim().startsWith("+");
  const sparkBars = positive ? [35, 44, 52, 66, 74, 82] : [78, 71, 64, 60, 52, 48];
  return (
    <GlassCard className="stagger-in border border-white/40 dark:border-white/10">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{label}</p>
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-slate-900 text-white dark:bg-white dark:text-slate-900" aria-hidden>
          <AppIcon name={icon} className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">{value}</p>
      <p className={`mt-1 text-xs font-semibold ${positive ? "text-emerald-600 dark:text-emerald-300" : "text-rose-600 dark:text-rose-300"}`}>{trend}</p>
      <div className="mt-3 flex h-7 items-end gap-1" aria-hidden>
        {sparkBars.map((h, idx) => (
          <motion.span
            key={`${label}-spark-${idx}`}
            className={`stat-rise w-1.5 rounded-sm ${positive ? "bg-emerald-400/80 dark:bg-emerald-300/70" : "bg-rose-400/80 dark:bg-rose-300/70"}`}
            style={{ height: `${h}%`, animationDelay: `${idx * 60}ms` }}
          />
        ))}
      </div>
    </GlassCard>
  );
}

export function BarChartCard({ title, values, palette }: { title: string; values: number[]; palette: string }) {
  const monthLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
  return (
    <GlassCard className="border border-white/40 dark:border-white/10">
      <SectionTitle title={title} subtitle="Rolling 8-period trend" />
      <div className="mt-4 space-y-3">
        <div className="relative flex h-40 items-end gap-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/60 px-2 pb-2 pt-6 dark:border-slate-700 dark:bg-slate-950/50">
          <div className="pointer-events-none absolute inset-x-0 top-6 h-px bg-slate-200/80 dark:bg-slate-700" />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-slate-200/60 dark:bg-slate-800" />
          <div className="pointer-events-none absolute inset-x-0 bottom-2 h-px bg-slate-200/80 dark:bg-slate-700" />
        {values.map((value, idx) => (
            <div key={`${title}-${idx}`} className="group flex-1">
              <div className="relative h-full w-full">
                <span className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded-md bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-white opacity-0 transition group-hover:opacity-100 dark:bg-slate-100 dark:text-slate-900">
                  {value}%
                </span>
                <motion.div
                  className={`h-full w-full rounded-t-xl bg-gradient-to-t ${palette} transition duration-300 group-hover:brightness-110`}
                  style={{ height: `${value}%` }}
                  aria-hidden
                />
              </div>
            </div>
        ))}
        </div>
        <div className="grid grid-cols-8 gap-2 text-center text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          {values.map((_, idx) => (
            <span key={`${title}-label-${idx}`}>{monthLabels[idx] ?? `P${idx + 1}`}</span>
          ))}
        </div>
      </div>
    </GlassCard>
  );
}

export function TimelineRail({ items }: { items: Array<{ stage: string; status: string; date: string }> }) {
  const toneByStatus: Record<string, string> = {
    Completed: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200",
    "In Progress": "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200",
    Upcoming: "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200",
  };

  return (
    <div className="mt-3 space-y-3" aria-label="Immigration timeline">
      {items.map((item, idx) => (
        <motion.div
          key={item.stage}
          className="relative rounded-2xl border border-slate-200/80 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-950/70"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.stage}</p>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${toneByStatus[item.status] ?? "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200"}`}>{item.status}</span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.date}</p>
          {idx < items.length - 1 ? <span className="pointer-events-none absolute -bottom-3 left-6 h-3 w-px bg-slate-300 dark:bg-slate-600" aria-hidden /> : null}
        </motion.div>
      ))}
    </div>
  );
}

export function QuickActionsGrid({ actions }: { actions: string[] }) {
  const icons: IconName[] = ["documents", "cases", "roadmap", "forms", "assistant", "office", "settings"];
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {actions.map((action, idx) => (
        <motion.button
          key={action}
          type="button"
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="grid h-5 w-5 place-items-center rounded-md bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300" aria-hidden>
            <AppIcon name={icons[idx % icons.length]} className="h-3 w-3" />
          </span>
          {action}
        </motion.button>
      ))}
    </div>
  );
}

export function NotificationsCenter({ alerts }: { alerts: Array<{ title: string; tone?: "high" | "normal" }> }) {
  return (
    <GlassCard className="border border-white/40 dark:border-white/10">
      <SectionTitle title="Notifications Center" subtitle="Recent case and policy alerts" />
      <ul className="mt-3 space-y-2">
        {alerts.map((alert, idx) => (
          <motion.li
            key={alert.title}
            className={`rounded-xl border px-3 py-2 text-sm ${alert.tone === "high" ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200" : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300"}`}
          >
            {alert.title}
          </motion.li>
        ))}
      </ul>
    </GlassCard>
  );
}

export function ProcessingTimesWidget({ rows }: { rows: Array<{ form: string; time: string }> }) {
  return (
    <GlassCard className="border border-white/40 dark:border-white/10">
      <SectionTitle title="Processing Times" subtitle="Latest estimated windows" />
      <div className="mt-3 space-y-2">
        {rows.map((row) => (
          <div key={row.form} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
            <span className="font-semibold text-slate-700 dark:text-slate-200">{row.form}</span>
            <span className="text-slate-500 dark:text-slate-400">{row.time}</span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

export function CountryGuideCard() {
  return (
    <GlassCard className="border border-white/40 dark:border-white/10">
      <SectionTitle title="Country Guide" subtitle="Visa trends and office notes" />
      <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">India, Pakistan, Philippines, and Canada updates include bulletin movement, local office processing behavior, and interview readiness guidance.</p>
      <div className="mt-3 grid gap-2 text-xs">
        <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">India: Family category movement +0.4 months this cycle.</div>
        <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">Pakistan: Embassy interview throughput remains stable.</div>
      </div>
    </GlassCard>
  );
}

export function LawFirmNetworkCard() {
  return (
    <GlassCard className="border border-indigo-200 bg-gradient-to-br from-indigo-700 to-cyan-600 text-white dark:border-indigo-500/40">
      <SectionTitle title="Law Firm Network" subtitle="Premium legal partners" />
      <p className="mt-3 text-sm text-indigo-50">Find vetted firms by specialty, language support, and approval history, then request consultation directly from your dashboard.</p>
      <div className="mt-3 grid gap-2 text-xs text-indigo-50">
        <div className="rounded-xl border border-white/25 bg-white/10 px-3 py-2">Langston & Co. • 92% approval ratio • 2 slots this week</div>
        <div className="rounded-xl border border-white/25 bg-white/10 px-3 py-2">Noble Immigration • Family + RFE specialists</div>
      </div>
      <button type="button" className="mt-4 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50">Explore Firms</button>
    </GlassCard>
  );
}

export function UpgradeCard({ title = "Upgrade to Enterprise" }: { title?: string }) {
  return (
    <GlassCard className="border border-transparent bg-gradient-to-br from-indigo-700 via-blue-600 to-cyan-600 text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-100">Premium Access</p>
      <h3 className="mt-2 text-lg font-bold">{title}</h3>
      <p className="mt-1 text-sm text-indigo-100">Unlock automation playbooks, AI agent monitoring, SLA alerts, and white-glove support.</p>
      <button type="button" className="mt-4 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-50">Upgrade Plan</button>
    </GlassCard>
  );
}

export function LoadingSkeletonPanel() {
  return (
    <div className="portal-bg min-h-[60vh] p-6">
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-4">
        <div className="skeleton-shimmer h-28 rounded-3xl" />
        <div className="skeleton-shimmer h-28 rounded-3xl" />
        <div className="skeleton-shimmer h-28 rounded-3xl" />
        <div className="skeleton-shimmer h-28 rounded-3xl" />
      </div>
      <div className="mx-auto mt-4 grid max-w-6xl gap-4 xl:grid-cols-[2fr_1fr]">
        <div className="skeleton-shimmer h-56 rounded-3xl" />
        <div className="skeleton-shimmer h-56 rounded-3xl" />
      </div>
      <div className="mx-auto mt-4 grid max-w-6xl gap-4 lg:grid-cols-3">
        <div className="skeleton-shimmer h-44 rounded-3xl" />
        <div className="skeleton-shimmer h-44 rounded-3xl" />
        <div className="skeleton-shimmer h-44 rounded-3xl" />
      </div>
    </div>
  );
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-center dark:border-slate-600 dark:bg-slate-900/60">
      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{title}</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{detail}</p>
    </div>
  );
}

export function InlineErrorState({ title, detail }: { title: string; detail: string }) {
  return (
    <div role="alert" className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
      <p className="font-semibold">{title}</p>
      <p className="mt-1">{detail}</p>
    </div>
  );
}

export function Drawer({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="Close drawer"
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="absolute right-0 top-0 h-full w-full max-w-md bg-white p-4 shadow-2xl dark:bg-slate-950"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              <button type="button" aria-label="Close" onClick={onClose} className="rounded-lg border border-slate-200 p-2 dark:border-slate-700">
                <AppIcon name="close" className="h-4 w-4" />
              </button>
            </div>
            <div className="h-[calc(100%-3rem)] overflow-auto">{children}</div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

export function Modal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <motion.button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            className="relative w-full max-w-xl rounded-3xl border border-white/30 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-slate-900"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              <button type="button" aria-label="Close" onClick={onClose} className="rounded-lg border border-slate-200 p-2 dark:border-slate-700">
                <AppIcon name="close" className="h-4 w-4" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: string[][];
}) {
  const badgeTone = (value: string) => {
    const normalized = value.toLowerCase();
    if (normalized.includes("approved") || normalized.includes("resolved") || normalized.includes("current")) {
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200";
    }
    if (normalized.includes("critical") || normalized.includes("high") || normalized.includes("error")) {
      return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200";
    }
    if (normalized.includes("pending") || normalized.includes("in progress") || normalized.includes("queued")) {
      return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200";
    }
    return "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200";
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700">
      <div className="overflow-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-700">
          <thead className="bg-slate-100/80 dark:bg-slate-800/70">
            <tr>
              {columns.map((col) => (
                <th key={col} scope="col" className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-300">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-700 dark:bg-slate-950/70">
            {rows.map((row, idx) => (
              <tr key={`row-${idx}`} className="transition hover:bg-slate-50 dark:hover:bg-slate-900/80">
                {row.map((value, valueIdx) => (
                  <td key={`cell-${idx}-${valueIdx}`} className="px-3 py-2 text-slate-600 dark:text-slate-200">
                    {/(approved|resolved|current|critical|high|error|pending|in progress|queued)/i.test(value) ? (
                      <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${badgeTone(value)}`}>{value}</span>
                    ) : (
                      value
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ProfileMenu({ open, onLogout }: { open: boolean; onLogout: () => void }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
          initial={{ opacity: 0, y: 8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.18 }}
        >
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-950">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Abookabar Y.</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">applicant@uscis-journey.com</p>
          </div>
          <Link href="/settings" className="mt-2 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10">
            <AppIcon name="settings" className="h-4 w-4" />
            Account Settings
          </Link>
          <button type="button" onClick={onLogout} className="mt-1 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose-600 transition hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/10">
            <AppIcon name="logout" className="h-4 w-4" />
            Logout
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function FormPanel({ title, fields }: { title: string; fields: Array<{ label: string; value: string }> }) {
  return (
    <GlassCard className="border border-white/40 dark:border-white/10">
      <SectionTitle title={title} subtitle="Editable field preview" />
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.label} className="text-sm text-slate-600 dark:text-slate-300">
            {field.label}
            <input defaultValue={field.value} className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none ring-indigo-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200" />
          </label>
        ))}
      </div>
    </GlassCard>
  );
}
