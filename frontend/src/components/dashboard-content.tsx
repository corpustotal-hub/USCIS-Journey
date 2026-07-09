import React from "react";
import { PortalShell } from "@/components/portal-shell";
import {
  AppIcon,
  BarChartCard,
  CountryGuideCard,
  EmptyState,
  GlassCard,
  InlineErrorState,
  LawFirmNetworkCard,
  MetricCard,
  NotificationsCenter,
  ProcessingTimesWidget,
  QuickActionsGrid,
  SectionTitle,
  TimelineRail,
  UpgradeCard,
} from "@/components/enterprise-ui";
import { MotionSection, MotionStagger } from "@/components/motion-primitives";

const timeline = [
  { stage: "Petition Filed", status: "Completed", date: "Jun 10, 2026" },
  { stage: "Case Review", status: "Completed", date: "Feb 15, 2026" },
  { stage: "Biometrics", status: "Interview Pending", date: "Mar 21, 2026" },
  { stage: "Decision", status: "Upcoming", date: "TBD" },
];

const quickActions = ["Upload", "Cases", "Roadmap", "Forms", "AI Coach", "Office"];

export function DashboardContent() {
  return (
    <PortalShell title="Your Immigration Journey" subtitle="Track, plan, and resolve every milestone from one premium workspace.">
      <MotionStagger className="grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Active Cases" value="3" trend="+2 this week" icon="cases" />
        <MetricCard label="Interview Readiness" value="72%" trend="+9.4%" icon="chart" />
        <MetricCard label="Unread Alerts" value="4" trend="+1 urgent" icon="notifications" />
        <MetricCard label="AI Accuracy" value="96.2%" trend="+2.1%" icon="spark" />
      </MotionStagger>

      <MotionSection className="mt-5 grid gap-4 xl:grid-cols-[2fr_1fr]">
        <GlassCard className="premium-outline border border-white/40 dark:border-white/10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <SectionTitle title="Your Immigration Journey" subtitle="Petition flow, case review, biometrics, and decision milestones" />
            <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110">View Full Timeline</button>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-950/70">
            <div className="grid gap-3 sm:grid-cols-4">
              {timeline.map((item, idx) => (
                <div key={item.stage} className="relative rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900/80">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">Step {idx + 1}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{item.stage}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.date}</p>
                  <span className="mt-2 inline-flex rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-200">{item.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              { form: "I-485 Adjustment", state: "Actively reviewed", urgency: "normal" },
              { form: "I-130 Petition", state: "Interview scheduled", urgency: "high" },
              { form: "I-765 Work Authorization", state: "Approved", urgency: "normal" },
            ].map((item) => (
              <div key={item.form} className="rounded-2xl border border-slate-200 bg-white/90 p-3 soft-glow dark:border-slate-700 dark:bg-slate-950/70">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.form}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.state}</p>
                <span className={`mt-2 inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${item.urgency === "high" ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200"}`}>{item.urgency === "high" ? "Action Needed" : "Healthy"}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="premium-outline border border-white/40 dark:border-white/10">
            <div className="flex items-start justify-between gap-3">
              <SectionTitle title="Ask Aboo AI" subtitle="Hi, I am Aboo, your USCIS immigration assistant." />
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-600 text-white" aria-hidden>
                <AppIcon name="assistant" className="h-5 w-5" />
              </span>
            </div>
            <div className="mt-3 space-y-2 text-xs">
              <button className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-slate-700 transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">What is the next step for my case?</button>
              <button className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-slate-700 transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">How long will my case take?</button>
              <button className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-slate-700 transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">What documents do I need?</button>
            </div>
            <button className="mt-3 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110">Chat with Aboo AI</button>
          </GlassCard>

          <NotificationsCenter alerts={[{ title: "RFE response due in 3 days", tone: "high" }, { title: "Biometrics appointment on May 15" }, { title: "Passport expiry reminder" }]} />

          <GlassCard className="border border-white/40 dark:border-white/10">
            <SectionTitle title="Quick Actions" subtitle="Frequent tasks" />
            <div className="mt-3">
              <QuickActionsGrid actions={quickActions} />
            </div>
          </GlassCard>
        </div>
      </MotionSection>

      <MotionSection className="mt-5 grid gap-4 xl:grid-cols-4">
        <GlassCard className="border border-white/40 dark:border-white/10">
          <SectionTitle title="Latest Updates" subtitle="Recent case movement" />
          <div className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-950">USCIS reviewed biometrics packet</div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-950">RFE status updated to pending response</div>
            <div className="rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-950">Case portal sync completed</div>
          </div>
        </GlassCard>
        <ProcessingTimesWidget rows={[{ form: "I-485", time: "8.5 - 14 months" }, { form: "I-130", time: "10 - 14 months" }, { form: "I-765", time: "2.5 - 4.5 months" }]} />
        <CountryGuideCard />
        <LawFirmNetworkCard />
      </MotionSection>

      <MotionSection className="mt-5 grid gap-4 xl:grid-cols-3">
        <BarChartCard title="Case Throughput" values={[34, 40, 52, 48, 67, 72, 76]} palette="from-indigo-600 to-blue-300" />
        <BarChartCard title="Approval Momentum" values={[26, 32, 45, 57, 63, 70, 78]} palette="from-cyan-600 to-emerald-300" />
        <UpgradeCard title="Unlock Priority Case Intelligence" />
      </MotionSection>

      <MotionSection className="mt-5 grid gap-4 lg:grid-cols-2">
        <EmptyState title="No upcoming interviews yet" detail="When USCIS schedules a new appointment, your interview card will appear here automatically." />
        <InlineErrorState title="Document sync delayed" detail="One uploaded file is still being scanned. Try again in a few minutes while background validation completes." />
      </MotionSection>
    </PortalShell>
  );
}
