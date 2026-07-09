"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@uscis-journey/ui";
import { AppIcon, Drawer, Modal, NotificationsCenter, ProfileMenu, UpgradeCard } from "@/components/enterprise-ui";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentProps<typeof AppIcon>["name"];
  badge?: string;
};

const primaryNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "My Cases", href: "/cases", icon: "cases" },
  { label: "Timeline", href: "/timeline", icon: "timeline" },
  { label: "Documents", href: "/documents", icon: "documents" },
  { label: "Forms", href: "/forms", icon: "forms" },
  { label: "Notifications", href: "/notifications", icon: "notifications", badge: "4" },
  { label: "Roadmap", href: "/roadmap", icon: "roadmap" },
  { label: "Visa Guide", href: "/visa-guide", icon: "guide" },
  { label: "Country Guide", href: "/country-guide", icon: "guide" },
  { label: "Office Locator", href: "/office-locator", icon: "office" },
  { label: "Law Firm Network", href: "/law-firm-network", icon: "law" },
  { label: "Interview Coach", href: "/interview-coach", icon: "coach" },
  { label: "USCIS Forms", href: "/uscis-forms", icon: "forms" },
  { label: "AI Assistant", href: "/assistant", icon: "assistant" },
  { label: "Settings", href: "/settings", icon: "settings" },
  { label: "Help Center", href: "/help-center", icon: "help" },
  { label: "Premium", href: "/premium", icon: "premium" },
];

function NavLink({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const pathname = usePathname();
  const active = pathname === item.href;

  return (
    <Link
      href={item.href}
      aria-label={item.label}
      className={[
        "group relative flex items-center rounded-xl px-3 py-2.5 text-sm transition-all duration-200",
        active
          ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-[0_10px_24px_rgba(79,70,229,0.35)]"
          : "text-slate-600 hover:bg-white/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white",
      ].join(" ")}
    >
      <span
        className={[
          "mr-3 grid h-7 w-7 place-items-center rounded-lg transition-colors",
          active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-700 dark:bg-white/10 dark:text-slate-300",
        ].join(" ")}
        aria-hidden
      >
        <AppIcon name={item.icon} className="h-4 w-4" />
      </span>
      {!collapsed && (
        <span className="ml-0 flex min-w-0 flex-1 items-center gap-2">
          <span className="truncate">{item.label}</span>
          {item.badge ? <span className="ml-auto rounded-full bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white">{item.badge}</span> : null}
        </span>
      )}
    </Link>
  );
}

export function PortalShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [alertsOpen, setAlertsOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const profileWrapRef = React.useRef<HTMLDivElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();

  React.useEffect(() => {
    setMenuOpen(false);
    setProfileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!profileWrapRef.current) return;
      if (!profileWrapRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setSearchOpen(false);
        setAlertsOpen(false);
      }
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="portal-bg min-h-screen text-slate-900 transition-colors dark:text-white">
      <div className="relative z-10 flex min-h-screen">
        <aside
          className={[
            "hidden border-r border-white/20 bg-white/72 p-3 backdrop-blur-xl transition-all duration-300 dark:border-white/10 dark:bg-slate-950/70 xl:flex xl:flex-col",
            collapsed ? "desktop-sidebar-collapsed" : "desktop-sidebar-expanded",
          ].join(" ")}
        >
          <div className="mb-4 flex items-center justify-between gap-2 rounded-2xl bg-white/80 px-2 py-2 soft-glow dark:bg-slate-900/80">
            {!collapsed && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">USCIS-Journey</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Your Immigration Journey, Simplified.</p>
              </div>
            )}
            <button
              type="button"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="rounded-lg border border-slate-200 px-2 py-1 text-xs text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-700 dark:text-slate-300"
              onClick={() => setCollapsed((v) => !v)}
            >
              {collapsed ? ">" : "<"}
            </button>
          </div>

          <nav className="space-y-1 overflow-auto pr-1">
            {primaryNav.map((item) => (
              <NavLink key={item.href} item={item} collapsed={collapsed} />
            ))}
            <Link
              href="/admin"
              aria-label="Admin panel"
              className="mt-2 block rounded-xl border border-dashed border-indigo-300 bg-indigo-50/70 px-3 py-2 text-sm text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300 dark:hover:bg-indigo-500/20"
            >
              <span className="inline-flex items-center gap-2">
                <AppIcon name="admin" className="h-4 w-4" />
                {!collapsed ? "Admin Panel" : "A"}
              </span>
            </Link>
          </nav>

          <div className="mt-4 rounded-2xl border border-white/40 bg-white/70 p-3 soft-glow dark:border-white/10 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-[11px] font-bold text-white">AY</span>
              {!collapsed && (
                <div>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">Abookabar Y.</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Premium Member</p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-auto">{!collapsed ? <UpgradeCard title="Upgrade to Premium" /> : <div className="grid h-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-600 to-cyan-500 text-xs font-bold text-white">PRO</div>}</div>
        </aside>

        <div className={["flex min-w-0 flex-1 flex-col", collapsed ? "desktop-content-collapsed" : "desktop-content-expanded"].join(" ")}>
          <header className="sticky top-0 z-30 border-b border-white/30 bg-white/72 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/65 sm:px-6">
            <div className="flex items-center gap-3 rounded-2xl bg-white/72 px-3 py-2 soft-glow dark:bg-slate-900/70">
              <button
                type="button"
                aria-label="Toggle menu"
                className="rounded-lg border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 lg:hidden"
                onClick={() => setMenuOpen((v) => !v)}
              >
                Menu
              </button>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
              </div>

              <label className="relative hidden w-full max-w-md md:block">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search cases, documents and forms"
                  className="flex w-full items-center rounded-xl border border-slate-200 bg-gradient-to-r from-white to-indigo-50 px-3 py-2.5 text-sm text-slate-500 outline-none ring-indigo-400 transition hover:border-indigo-300 dark:border-slate-700 dark:from-slate-900 dark:to-indigo-950/40 dark:text-slate-300"
                >
                  <AppIcon name="search" className="mr-2 h-4 w-4" />
                  Search cases, documents, forms...
                </button>
              </label>

              <button
                type="button"
                aria-label="Toggle light or dark mode"
                className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300"
                onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              >
                <span className="inline-flex items-center gap-1">
                  <AppIcon name="theme" className="h-3.5 w-3.5" />
                  {resolvedTheme === "dark" ? "Light" : "Dark"}
                </span>
              </button>

              <div className="relative">
                <button
                  type="button"
                  aria-label="Toggle alerts panel"
                  className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300"
                  onClick={() => setAlertsOpen(true)}
                >
                  <span className="inline-flex items-center gap-1">
                    <AppIcon name="alert" className="h-3.5 w-3.5" />
                    Alerts
                  </span>
                </button>
              </div>

              <div className="relative" ref={profileWrapRef}>
                <button
                  type="button"
                  aria-label="Open profile menu"
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300"
                  onClick={() => setProfileOpen((v) => !v)}
                >
                  <span className="inline-flex items-center gap-1">
                    <AppIcon name="user" className="h-3.5 w-3.5" />
                    Profile
                  </span>
                </button>
                <ProfileMenu open={profileOpen} onLogout={handleLogout} />
              </div>

              <button
                type="button"
                aria-label="Logout"
                className="rounded-xl bg-gradient-to-r from-slate-900 to-indigo-900 px-3 py-2 text-xs font-semibold text-white transition hover:brightness-110 dark:from-white dark:to-slate-200 dark:text-slate-900"
                onClick={handleLogout}
              >
                <span className="inline-flex items-center gap-1">
                  <AppIcon name="logout" className="h-3.5 w-3.5" />
                  Logout
                </span>
              </button>
            </div>

            <AnimatePresence>
              {menuOpen ? (
                <motion.div
                  className="mt-3 rounded-xl border border-slate-200 bg-white p-2 dark:border-slate-700 dark:bg-slate-900 xl:hidden"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="grid gap-1 sm:grid-cols-2">
                    {primaryNav.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </header>

          <main className="flex-1 w-full px-4 py-5 pb-24 sm:px-6 md:pb-6">{children}</main>

          <Modal open={searchOpen} title="Global Search" onClose={() => setSearchOpen(false)}>
            <div className="space-y-3">
              <label className="block text-sm text-slate-600 dark:text-slate-300">
                Search Query
                <input
                  autoFocus
                  placeholder="Try: biometrics, I-485, interview"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none ring-indigo-400 focus:ring-2 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                />
              </label>
              <div className="grid gap-2 text-sm text-slate-600 dark:text-slate-300">
                <button type="button" className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-left transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950">Open latest case summary</button>
                <button type="button" className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-left transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950">Find pending document requests</button>
                <button type="button" className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-left transition hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-950">Show upcoming timeline milestones</button>
              </div>
            </div>
          </Modal>

          <Drawer open={alertsOpen} title="Notification Center" onClose={() => setAlertsOpen(false)}>
            <NotificationsCenter
              alerts={[
                { title: "RFE response due in 3 days", tone: "high" },
                { title: "Biometrics appointment on May 15" },
                { title: "Passport expiry reminder" },
                { title: "New USCIS policy update posted" },
              ]}
            />
          </Drawer>

          <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/30 bg-white/90 p-2 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90 md:hidden">
            <div className="grid grid-cols-5 gap-1 text-center text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {[
                { href: "/dashboard", label: "Home", icon: "dashboard" as const },
                { href: "/cases", label: "Cases", icon: "cases" as const },
                { href: "/timeline", label: "Timeline", icon: "timeline" as const },
                { href: "/notifications", label: "Alerts", icon: "notifications" as const },
                { href: "/settings", label: "More", icon: "settings" as const },
              ].map((item) => {
                const active = pathname === item.href;
                return (
                  <motion.div key={item.href} whileTap={{ scale: 0.95 }}>
                    <Link href={item.href} className={`rounded-lg px-2 py-2 transition ${active ? "bg-indigo-600 text-white" : "hover:bg-slate-100 dark:hover:bg-white/10"}`}>
                    <span className="flex flex-col items-center gap-1">
                      <AppIcon name={item.icon} className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
