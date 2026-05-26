import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteNav, SiteFooter } from "@/components/site-chrome";
import { ArrowUpRight, Zap, Network, Library } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Campus Connect — The New College OS" },
      { name: "description", content: "Unified student hub for notes, events, lost & found, clubs, and chat. Built for the modern academic experience." },
      { property: "og:title", content: "Campus Connect — The New College OS" },
      { property: "og:description", content: "Notes, events, lost & found, clubs, and chat in one platform." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* Hero */}
      <section className="relative pt-24 pb-12 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-noise opacity-30 pointer-events-none [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-block px-3 py-1 border border-primary/30 bg-primary/5 text-primary text-[10px] font-mono mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            V0.4_BETA // CONNECTING 12.4K STUDENTS
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            THE NEW<br />
            <span className="text-gradient-neon">COLLEGE OS</span>
          </h1>
          <p className="max-w-xl mx-auto text-muted-foreground mb-12 text-balance leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-700 delay-200">
            Unified student hub for resource sharing, club management, and peer networking.
            High-velocity tools for the modern academic experience.
          </p>
          <div className="flex flex-wrap justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-700 delay-300">
            <Link to="/signup" className="px-8 py-4 bg-primary text-primary-foreground font-black font-mono flex items-center gap-2 hover:bg-foreground transition-colors">
              GET_STARTED_ <ArrowUpRight className="size-4" />
            </Link>
            <Link to="/dashboard" className="px-8 py-4 border border-border font-mono text-muted-foreground hover:text-foreground hover:border-foreground transition-colors">
              VIEW_DEMO
            </Link>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto border border-border bg-card scan-effect overflow-hidden animate-in fade-in zoom-in-95 duration-1000 delay-500">
          <div className="flex h-[560px]">
            <aside className="w-60 border-r border-border p-6 hidden lg:block bg-black/30">
              <div className="space-y-8">
                <div className="space-y-4">
                  <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Main_Menu</p>
                  <div className="space-y-2 font-mono text-xs">
                    <div className="flex items-center gap-3 text-primary bg-primary/5 px-2 py-1.5 border-l-2 border-primary">Activity_Feed</div>
                    <div className="flex items-center gap-3 text-muted-foreground px-2 py-1.5">Vault_Notes</div>
                    <div className="flex items-center gap-3 text-muted-foreground px-2 py-1.5">Lost_&_Found</div>
                    <div className="flex items-center gap-3 text-muted-foreground px-2 py-1.5">Events</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Active_Clubs</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-300"><div className="size-2 bg-accent rounded-full" /> AI_Robotics</div>
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-300"><div className="size-2 bg-muted rounded-full" /> Design_Lab</div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="flex-1 flex flex-col">
              <header className="h-14 border-b border-border flex items-center justify-between px-6 bg-black/10">
                <span className="font-mono text-xs text-muted-foreground">SESSION: ACTIVE // US_EAST_1</span>
                <div className="size-8 bg-zinc-800 rounded-full border border-border" />
              </header>
              <div className="flex-1 p-6 overflow-hidden">
                <div className="grid grid-cols-12 gap-6 h-full">
                  <div className="col-span-12 lg:col-span-8 space-y-4">
                    <div className="p-4 border border-border bg-white/[0.03]">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono text-primary">[SYSTEM_POST]</span>
                        <span className="text-xs font-mono text-muted-foreground">2m_ago</span>
                      </div>
                      <p className="text-sm text-zinc-300">New Study Guide: CS402 Theory of Computation added to Vault_Notes by @neo_dev.</p>
                      <div className="mt-4 h-1 w-full bg-zinc-800"><div className="h-full bg-accent w-3/4" /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="aspect-video bg-zinc-900 border border-border p-4">
                        <p className="text-[10px] font-mono text-muted-foreground uppercase mb-2">Weekly_Stats</p>
                        <div className="text-3xl font-black text-primary">84%</div>
                        <p className="text-[10px] text-zinc-400 uppercase">Resource_Score</p>
                      </div>
                      <div className="aspect-video bg-zinc-900 border border-border p-4">
                        <p className="text-[10px] font-mono text-muted-foreground uppercase mb-2">Network_Pulse</p>
                        <div className="text-3xl font-black text-accent">1,204</div>
                        <p className="text-[10px] text-zinc-400 uppercase">Live_Users</p>
                      </div>
                    </div>
                  </div>
                  <div className="hidden lg:block col-span-4 border border-border bg-black/20 p-4 space-y-4">
                    <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Upcoming_Events</p>
                    <div className="space-y-3">
                      <div className="p-3 bg-zinc-900 border-l-2 border-primary">
                        <p className="text-xs font-bold">Hackathon_24 Kickoff</p>
                        <p className="text-[10px] font-mono text-muted-foreground mt-1">TODAY @ 18:00</p>
                      </div>
                      <div className="p-3 bg-zinc-900 border-l-2 border-accent/40">
                        <p className="text-xs font-bold">Photography Workshop</p>
                        <p className="text-[10px] font-mono text-muted-foreground mt-1">TMRW @ 14:00</p>
                      </div>
                      <div className="p-3 bg-zinc-900 border-l-2 border-muted">
                        <p className="text-xs font-bold">Career Fair 2026</p>
                        <p className="text-[10px] font-mono text-muted-foreground mt-1">OCT 26 @ 10:00</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-px bg-border">
            {[
              { n: "01", title: "THE_VAULT", icon: Library, color: "primary", text: "Peer-vetted lecture notes, study guides, and exam blueprints. Academic leverage in one click." },
              { n: "02", title: "LIVE_FLOW", icon: Zap, color: "accent", text: "Real-time campus pulse. From lost airpods to flash meetups. Never miss a moment in the physical quad." },
              { n: "03", title: "FORGE_CLUBS", icon: Network, color: "muted", text: "Run your organization with pro tools. Rosters, ticketing, treasury, and announcements built in." },
            ].map((f) => {
              const Icon = f.icon;
              const colorCls = f.color === "primary" ? "text-primary border-primary/30 bg-primary/5" : f.color === "accent" ? "text-accent border-accent/30 bg-accent/5" : "text-muted-foreground border-border bg-muted/30";
              const hoverCls = f.color === "primary" ? "group-hover:text-primary" : f.color === "accent" ? "group-hover:text-accent" : "group-hover:text-foreground";
              return (
                <div key={f.n} className="bg-background p-12 group transition-colors">
                  <div className={`size-10 mb-8 flex items-center justify-center font-mono border ${colorCls}`}>
                    <Icon className="size-4" />
                  </div>
                  <p className="font-mono text-[10px] text-muted-foreground mb-2">{f.n}_</p>
                  <h3 className={`text-2xl font-black mb-4 transition-colors ${hoverCls}`}>{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="border-l-4 border-primary pl-8 md:pl-12">
            <p className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-4xl">
              "THIS ISN'T JUST ANOTHER FORUM. IT'S THE OPERATING SYSTEM FOR OUR STUDENT LIFE. WE BUILT OUR ENTIRE TECH CLUB ON THIS STACK."
            </p>
            <div className="mt-12 flex items-center gap-4">
              <div className="size-12 rounded-sm border border-border bg-zinc-800" />
              <div>
                <p className="font-mono text-sm font-bold">SARAH_CHEN</p>
                <p className="font-mono text-[10px] text-muted-foreground">ENGINEERING LEAD // MIT</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
