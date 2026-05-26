import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, Rss, FileText, Search, CalendarDays,
  MessagesSquare, User, LogOut, Bell, Menu, X,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";

const nav = [
  { to: "/dashboard", label: "DASHBOARD", icon: LayoutDashboard, key: "dash" },
  { to: "/feed", label: "FEED", icon: Rss, key: "feed" },
  { to: "/notes", label: "VAULT_NOTES", icon: FileText, key: "notes" },
  { to: "/lost-found", label: "LOST_&_FOUND", icon: Search, key: "lost" },
  { to: "/events", label: "EVENTS_&_CLUBS", icon: CalendarDays, key: "events" },
  { to: "/chat", label: "CHAT", icon: MessagesSquare, key: "chat" },
  { to: "/profile", label: "PROFILE", icon: User, key: "profile" },
] as const;

export function AppShell({ children, title, subtitle }: { children: React.ReactNode; title: string; subtitle?: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { user, profile, loading, signOut } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      navigate({ to: "/login" });
    }
  }, [loading, user, navigate]);

  if (loading || !user) {
    return (
      <div className="min-h-screen grid place-items-center bg-background">
        <p className="font-mono text-xs text-muted-foreground">LOADING_SESSION...</p>
      </div>
    );
  }

  const initials = (profile?.full_name || user.email || "U").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <aside
        className={`fixed lg:sticky top-0 z-40 h-screen w-64 border-r border-border bg-sidebar flex flex-col transition-transform ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-16 border-b border-border px-6 flex items-center justify-between">
          <Link to="/" className="font-mono font-bold tracking-tighter flex items-center gap-2">
            <span className="size-2.5 bg-primary rounded-full" style={{ animation: "pulse-dot 1.6s ease-in-out infinite" }} />
            CAMPUS_OS
          </Link>
          <button className="lg:hidden text-muted-foreground" onClick={() => setOpen(false)}>
            <X className="size-4" />
          </button>
        </div>

        <div className="p-4">
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest px-2 mb-3">Main_Menu</p>
          <nav className="space-y-0.5">
            {nav.map((item) => {
              const active = pathname === item.to || (item.to !== "/dashboard" && pathname.startsWith(item.to));
              const Icon = item.icon;
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 font-mono text-xs transition-colors ${
                    active
                      ? "text-primary bg-primary/5 border-l-2 border-primary"
                      : "text-muted-foreground hover:text-foreground border-l-2 border-transparent"
                  }`}
                >
                  <Icon className="size-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-border p-4">
          <div className="flex items-center gap-3 px-2 py-2 mb-2">
            <div className="size-8 bg-primary/20 border border-primary/40 rounded-full grid place-items-center font-mono text-[10px] font-bold text-primary">{initials}</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold truncate">{profile?.full_name || "Student"}</p>
              <p className="text-[10px] font-mono text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>
          <button
            onClick={async () => { await signOut(); navigate({ to: "/" }); }}
            className="w-full flex items-center gap-3 px-3 py-2 font-mono text-xs text-muted-foreground hover:text-destructive transition-colors"
          >
            <LogOut className="size-3.5" />
            DISCONNECT_
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 border-b border-border bg-background/80 backdrop-blur-md flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-muted-foreground" onClick={() => setOpen(true)}>
              <Menu className="size-5" />
            </button>
            <div>
              <h1 className="font-bold tracking-tight text-base sm:text-lg">{title}</h1>
              {subtitle && <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{subtitle}</p>}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline font-mono text-[10px] text-muted-foreground">SESSION: LIVE</span>
            <button className="relative size-9 grid place-items-center border border-border hover:border-primary transition-colors">
              <Bell className="size-4" />
              <span className="absolute top-1 right-1 size-1.5 bg-primary rounded-full" />
            </button>
            <div className="size-9 bg-primary/20 border border-primary/40 rounded-full grid place-items-center font-mono text-[10px] font-bold text-primary">{initials}</div>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
