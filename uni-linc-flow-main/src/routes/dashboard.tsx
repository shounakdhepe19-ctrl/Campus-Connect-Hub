import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { TrendingUp, Users, FileText, CalendarDays, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard // Campus Connect" }] }),
  component: Dashboard,
});

const stats = [
  { label: "Resource_Score", value: "84%", icon: TrendingUp, color: "text-primary" },
  { label: "Live_Users", value: "1,204", icon: Users, color: "text-accent" },
  { label: "Notes_Uploaded", value: "412", icon: FileText, color: "text-foreground" },
  { label: "Events_Week", value: "18", icon: CalendarDays, color: "text-primary" },
];

const feed = [
  { tag: "SYSTEM_POST", time: "2m_ago", body: "New Study Guide: CS402 Theory of Computation added to Vault_Notes by @neo_dev.", progress: 75 },
  { tag: "EVENT", time: "12m_ago", body: "Hackathon_24 kickoff registration is now LIVE. 142/300 seats claimed.", progress: 47 },
  { tag: "LOST_&_FOUND", time: "44m_ago", body: "MacBook Air (Space Gray) reported found near Library Stack 3B. Owner: please verify.", progress: 0 },
];

function Dashboard() {
  return (
    <AppShell title="Morning, Julian" subtitle="SESSION_LOG // 2026-05-22">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="border border-border bg-card p-5 hover:border-primary/40 transition-colors group">
              <div className="flex items-center justify-between mb-4">
                <Icon className={`size-4 ${s.color}`} />
                <ArrowUpRight className="size-3 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className={`text-3xl font-black tracking-tighter ${s.color}`}>{s.value}</p>
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-1">{s.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Activity Feed */}
        <div className="col-span-12 lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Activity_Feed_</h2>
            <button className="font-mono text-[10px] text-primary hover:underline">VIEW_ALL_</button>
          </div>
          {feed.map((f, i) => (
            <div key={i} className="border border-border bg-card p-5 hover:border-border/80 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono text-primary">[{f.tag}]</span>
                <span className="text-xs font-mono text-muted-foreground">{f.time}</span>
              </div>
              <p className="text-sm text-zinc-300">{f.body}</p>
              {f.progress > 0 && (
                <div className="mt-4 h-1 w-full bg-secondary">
                  <div className="h-full bg-accent" style={{ width: `${f.progress}%` }} />
                </div>
              )}
            </div>
          ))}

          <div className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Trending_Notes_</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {["CS_402_Theory_of_Computation", "MATH_241_Linear_Algebra", "PHYS_201_Quantum_Mech", "ECON_310_Macroeconomics"].map((n) => (
                <div key={n} className="border border-border p-3 hover:border-primary/40 transition-colors cursor-pointer">
                  <p className="font-mono text-xs">{n}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">128 downloads · PDF</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Side Widget */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Upcoming_Events_</p>
            <div className="space-y-3">
              {[
                { name: "Hackathon_24 Kickoff", time: "TODAY @ 18:00", color: "border-primary" },
                { name: "Photography Workshop", time: "TMRW @ 14:00", color: "border-accent/60" },
                { name: "Career Fair 2026", time: "OCT 26 @ 10:00", color: "border-muted" },
                { name: "Jazz Night @ The Cellar", time: "OCT 28 @ 20:00", color: "border-muted" },
              ].map((e) => (
                <div key={e.name} className={`p-3 bg-background border-l-2 ${e.color}`}>
                  <p className="text-xs font-bold">{e.name}</p>
                  <p className="text-[10px] font-mono text-muted-foreground mt-1">{e.time}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Network_Pulse_</p>
            <div className="space-y-2">
              {[
                { label: "Posts_Today", v: 38, max: 50 },
                { label: "Notes_Shared", v: 12, max: 20 },
                { label: "Items_Recovered", v: 4, max: 10 },
              ].map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between text-[10px] font-mono text-muted-foreground mb-1">
                    <span>{m.label}</span>
                    <span>{m.v}/{m.max}</span>
                  </div>
                  <div className="h-1 bg-secondary">
                    <div className="h-full bg-primary" style={{ width: `${(m.v / m.max) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
