import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { FileText, Rss, Award, Activity } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile // Campus Connect" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <AppShell title="Profile" subtitle="NODE_VIEW // @julian">
      <div className="border border-border bg-card p-6 lg:p-8 mb-6 relative overflow-hidden">
        <div className="absolute inset-0 grid-noise opacity-20" />
        <div className="relative flex flex-col sm:flex-row gap-6 items-start">
          <div className="size-24 bg-zinc-800 border border-border rounded-sm" />
          <div className="flex-1">
            <p className="font-mono text-[10px] text-primary mb-2">VERIFIED_NODE · CS_YEAR_3</p>
            <h2 className="text-3xl font-black tracking-tighter">Julian Reyes</h2>
            <p className="text-sm text-muted-foreground font-mono">@julian · julian@university.edu</p>
            <p className="text-sm text-zinc-300 mt-4 max-w-xl">
              Studying Computer Science with a focus on distributed systems. Maintainer of the CS402 study guide. Co-founder of AI_Robotics club.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {["#systems", "#robotics", "#linux", "#rust"].map((t) => (
                <span key={t} className="font-mono text-[10px] border border-border px-2 py-1 text-muted-foreground">{t}</span>
              ))}
            </div>
          </div>
          <button className="bg-primary text-primary-foreground px-5 py-2 font-mono text-xs font-bold hover:bg-foreground transition-colors">
            EDIT_PROFILE_
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Posts", value: 142, icon: Rss },
          { label: "Notes_Shared", value: 38, icon: FileText },
          { label: "Reputation", value: "9.4", icon: Award },
          { label: "Activity_Streak", value: "47d", icon: Activity },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="border border-border bg-card p-5">
              <Icon className="size-4 text-primary mb-3" />
              <p className="text-3xl font-black tracking-tighter">{s.value}</p>
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-1">{s.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-7">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Recent_Posts_</p>
          <div className="space-y-3">
            {[
              { tag: "STUDY", body: "Just pushed v3 of the Linear Algebra cheatsheet. Added eigenvector proofs.", time: "2h" },
              { tag: "EVENT", body: "Hosting an open lab session tonight for the robotics team. 8PM sharp.", time: "1d" },
              { tag: "QUESTION", body: "Anyone got a clean Rust async runtime breakdown? Tokio docs are a maze.", time: "2d" },
            ].map((p, i) => (
              <div key={i} className="border border-border bg-card p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-mono text-primary">[{p.tag}]</span>
                  <span className="text-[10px] font-mono text-muted-foreground">{p.time}</span>
                </div>
                <p className="text-sm text-zinc-300">{p.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Uploaded_Notes_</p>
          <div className="space-y-3">
            {[
              { title: "Theory_of_Computation_Summary", dl: 412 },
              { title: "Distributed_Systems_W4_Notes", dl: 187 },
              { title: "Rust_Async_Primer", dl: 96 },
            ].map((n) => (
              <div key={n.title} className="border border-border bg-card p-4 flex items-center gap-3">
                <div className="size-9 border border-primary/30 bg-primary/5 text-primary grid place-items-center"><FileText className="size-4" /></div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs truncate">{n.title}</p>
                  <p className="text-[10px] font-mono text-muted-foreground">{n.dl} downloads</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
