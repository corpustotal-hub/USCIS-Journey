import React from "react";
import {
  AppIcon,
  BarChartCard,
  DataTable,
  FormPanel,
  GlassCard,
  MetricCard,
  QuickActionsGrid,
  SectionTitle,
  UpgradeCard,
} from "@/components/enterprise-ui";
import { MotionSection, MotionStagger } from "@/components/motion-primitives";

const kpis = [
  ["Total Users", "128,540", "+18.6%"],
  ["New Signups", "24,932", "+22.4%"],
  ["Active Users", "85,672", "+16.2%"],
  ["Total Revenue", "$287,650", "+28.7%"],
  ["Paid Subscriptions", "18,357", "+21.5%"],
  ["Support Tickets", "1,253", "-8.3%"],
] as const;

const adminNav = [
  "Overview",
  "Analytics",
  "Users",
  "Traffic",
  "Revenue",
  "Subscriptions",
  "Case Management",
  "Requests",
  "Tickets",
  "AI Agents",
  "Marketing",
  "Country Insights",
  "App Performance",
  "System Health",
  "Activity Logs",
  "Reports",
  "Settings",
];

export function AdminContent() {
  return (
    <div className="portal-bg min-h-screen text-slate-900 transition-colors dark:text-white">
      <div className="relative z-10 flex min-h-screen">
        <aside className="hidden border-r border-white/20 bg-white/80 p-3 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80 xl:flex xl:flex-col admin-desktop-sidebar">
          <div className="mb-4 px-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">USCIS-Journey</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Admin Control Center</p>
          </div>
          <nav className="space-y-1 overflow-auto pr-1">
            {adminNav.map((item, idx) => (
              <button
                type="button"
                key={item}
                aria-label={item}
                className={[
                  "flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm transition",
                  idx === 0
                    ? "bg-indigo-600 text-white shadow-[0_8px_20px_rgba(79,70,229,0.35)]"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10",
                ].join(" ")}
              >
                <span className="mr-3 grid h-6 w-6 place-items-center rounded-lg bg-current/20" aria-hidden>
                  <AppIcon name={idx % 2 === 0 ? "chart" : "spark"} className="h-4 w-4" />
                </span>
                {item}
              </button>
            ))}
          </nav>
          <div className="mt-auto">
            <UpgradeCard />
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-4 sm:p-6 admin-desktop-content">
          <header className="glass-card rounded-3xl border border-white/40 p-4 soft-glow dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin Overview</h1>
                <p className="text-sm text-slate-600 dark:text-slate-300">Enterprise analytics and platform operations center.</p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <button className="rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900">24H</button>
                <button className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-300">7D</button>
                <button className="rounded-lg border border-slate-200 px-3 py-1.5 font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:text-slate-300">30D</button>
              </div>
            </div>
          </header>

          <MotionStagger className="mt-4 grid gap-3 lg:grid-cols-3 xl:grid-cols-6">
            {kpis.map(([label, value, delta]) => (
              <MetricCard key={label} label={label} value={value} trend={delta} icon="chart" />
            ))}
          </MotionStagger>

          <MotionSection className="mt-4 grid gap-4 xl:grid-cols-[1.7fr_1fr]">
            <div className="grid gap-4 md:grid-cols-2">
              <BarChartCard title="Traffic Analytics" values={[45, 52, 58, 64, 68, 72]} palette="from-indigo-600 to-indigo-300" />
              <BarChartCard title="Revenue Growth" values={[40, 48, 50, 62, 67, 74]} palette="from-violet-600 to-fuchsia-300" />
              <BarChartCard title="User Growth" values={[28, 33, 38, 48, 56, 61]} palette="from-cyan-600 to-blue-300" />
              <BarChartCard title="AI Agent Performance" values={[62, 67, 70, 73, 76, 81]} palette="from-emerald-600 to-teal-300" />
            </div>

            <div className="space-y-4">
              <GlassCard className="border border-white/40 dark:border-white/10">
                <SectionTitle title="Country Insights" subtitle="User distribution" />
                <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                  <li>United States • 32.5%</li>
                  <li>India • 18.7%</li>
                  <li>Pakistan • 7.1%</li>
                  <li>Philippines • 6.5%</li>
                  <li>Bangladesh • 5.6%</li>
                  <li>Canada • 4.8%</li>
                </ul>
              </GlassCard>
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-500/30 dark:bg-emerald-500/10">
                <h3 className="text-sm font-semibold text-emerald-700 dark:text-emerald-200">System Health</h3>
                <ul className="mt-3 space-y-1 text-xs text-emerald-700 dark:text-emerald-100">
                  <li>Web: Operational</li>
                  <li>Mobile: Operational</li>
                  <li>AI Services: Operational</li>
                  <li>Payment Gateway: Operational</li>
                </ul>
              </div>
              <GlassCard className="border border-white/40 dark:border-white/10">
                <SectionTitle title="Subscription Management" subtitle="Plan health and churn" />
                <div className="mt-3 grid gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">Enterprise tier renewals this week: 124</p>
                  <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">At-risk subscriptions flagged: 19</p>
                </div>
              </GlassCard>
            </div>
          </MotionSection>

          <MotionSection className="mt-4 grid gap-4 lg:grid-cols-3">
            <GlassCard className="border border-white/40 dark:border-white/10">
              <SectionTitle title="Support Tickets" subtitle="Queue and priority" />
              <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                <li>Payment issue with annual plan • High</li>
                <li>Unable to download document • Medium</li>
                <li>Case status not updating • High</li>
                <li>RFE response guidance needed • Low</li>
              </ul>
            </GlassCard>
            <GlassCard className="border border-white/40 dark:border-white/10">
              <SectionTitle title="Marketing & Reports" subtitle="Campaign and executive snapshots" />
              <div className="mt-3 grid gap-2 text-xs text-slate-600 dark:text-slate-300">
                <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">Campaign CTR up 14% month-over-month</p>
                <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">Weekly board report generated at 08:00 UTC</p>
              </div>
            </GlassCard>
            <GlassCard className="border border-white/40 dark:border-white/10">
              <SectionTitle title="Quick Actions" subtitle="Operations shortcuts" />
              <div className="mt-3">
                <QuickActionsGrid actions={["Create Announcement", "Send Push", "Add Content", "Generate Report", "Manage Users", "System Settings"]} />
              </div>
            </GlassCard>
          </MotionSection>

          <MotionSection className="mt-4 grid gap-4 xl:grid-cols-4">
            {[
              ["United States", "27,175 users", "$115,430 revenue"],
              ["India", "23,998 users", "$46,760 revenue"],
              ["Pakistan", "10,029 users", "$18,250 revenue"],
              ["Philippines", "9,102 users", "$15,620 revenue"],
            ].map(([country, users, revenue]) => (
              <GlassCard key={country} className="border border-white/40 p-4 dark:border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">{country}</p>
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{users}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{revenue}</p>
              </GlassCard>
            ))}
          </MotionSection>

          <MotionSection className="mt-4">
            <GlassCard className="border border-white/40 dark:border-white/10">
              <SectionTitle title="Activity Logs" subtitle="Recent platform events" />
              <div className="mt-3 grid gap-2 text-xs text-slate-600 dark:text-slate-300 sm:grid-cols-2 xl:grid-cols-4">
                <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">09:21 UTC • AI policy index refreshed</p>
                <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">09:16 UTC • New subscription upgraded to Enterprise</p>
                <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">08:55 UTC • Ticket #4832 assigned to Ops</p>
                <p className="rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950">08:37 UTC • Traffic anomaly auto-resolved</p>
              </div>
            </GlassCard>
          </MotionSection>

          <MotionSection className="mt-4 grid gap-4 xl:grid-cols-3">
            <GlassCard className="border border-white/40 dark:border-white/10 xl:col-span-2">
              <SectionTitle title="Reports Table" subtitle="Export-ready analytics dataset" />
              <div className="mt-3">
                <DataTable
                  columns={["Report", "Owner", "Frequency", "Last Run"]}
                  rows={[
                    ["Revenue by Plan", "Finance", "Daily", "09:10 UTC"],
                    ["Traffic by Region", "Growth", "Hourly", "09:25 UTC"],
                    ["Agent SLA Compliance", "Operations", "Daily", "08:40 UTC"],
                  ]}
                />
              </div>
            </GlassCard>

            <FormPanel
              title="System Configuration"
              fields={[
                { label: "Alert Threshold", value: "85" },
                { label: "Report Cadence", value: "Daily" },
                { label: "Retention (days)", value: "120" },
                { label: "Support SLA", value: "4h" },
              ]}
            />
          </MotionSection>
        </main>
      </div>
    </div>
  );
}
