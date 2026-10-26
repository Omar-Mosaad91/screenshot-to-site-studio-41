import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Dumbbell, Library, Apple, MessageCircle, LineChart, UserCog, Menu, X, Languages } from "lucide-react";
import { useI18n, type DictKey } from "@/lib/i18n";
import { isBackendConnected } from "@/lib/api";
import { demoUser } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const nav: { to: string; key: DictKey; icon: typeof Dumbbell }[] = [
  { to: "/", key: "dashboard", icon: LayoutDashboard },
  { to: "/workouts", key: "workouts", icon: Dumbbell },
  { to: "/exercises", key: "exercises", icon: Library },
  { to: "/nutrition", key: "nutrition", icon: Apple },
  { to: "/coach", key: "coach", icon: MessageCircle },
  { to: "/progress", key: "progress", icon: LineChart },
  { to: "/settings", key: "settings", icon: UserCog },
];

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-lime shadow-glow">
        <Dumbbell className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
      </div>
      <span className="font-display text-lg font-bold tracking-tight">Coach<span className="text-primary">AI</span></span>
    </div>
  );
}

function NavList({ onNavigate }: { onNavigate?: (() => void) | undefined }) {
  const { t } = useI18n();
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="flex flex-col gap-1">
      {nav.map((n) => {
        const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
        return (
          <Link key={n.to} to={n.to} onClick={onNavigate}
            className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground")}>
            <n.icon className={cn("h-[18px] w-[18px]", active && "text-primary")} />
            {t(n.key)}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: (() => void) | undefined }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="flex h-full flex-col gap-6 p-4">
      <div className="px-2 pt-2"><Logo /></div>
      <NavList onNavigate={onNavigate} />
      <div className="mt-auto space-y-3">
        <button onClick={() => setLang(lang === "en" ? "ar" : "en")}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/60">
          <Languages className="h-[18px] w-[18px]" /> {t("language")}: {lang === "en" ? "English" : "العربية"}
        </button>
        <div className="flex items-center gap-3 rounded-xl border border-sidebar-border p-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-secondary font-semibold text-primary">{demoUser.name[0]}</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{demoUser.name}</p>
            <p className="truncate text-xs text-muted-foreground">{isBackendConnected() ? "Backend connected" : "Preview mode · not signed in"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex min-h-screen w-full">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-e border-sidebar-border bg-sidebar lg:block">
        <SidebarBody />
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 start-0 w-72 border-e border-sidebar-border bg-sidebar animate-rise">
            <button aria-label="Close menu" className="absolute end-3 top-4 p-2" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
            <SidebarBody onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background/80 px-4 backdrop-blur lg:hidden">
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="p-2"><Menu className="h-5 w-5" /></button>
          <Logo />
          <span className="w-9" />
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
