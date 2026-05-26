import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { Calendar, MapPin, Users, X } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Events & Clubs // Campus Connect" }] }),
  component: EventsPage,
});

const EVENTS = [
  { id: 1, name: "Hackathon_24 Kickoff", date: "TODAY · 18:00", location: "Engineering Hall", attendees: 142, club: "AI_Robotics", color: "border-primary", desc: "48-hour hackathon. Build anything. Sponsors include Linear, Vercel, and Anthropic. Free food + swag." },
  { id: 2, name: "Photography Workshop", date: "TMRW · 14:00", location: "Art Studio B", attendees: 28, club: "Design_Lab", color: "border-accent" },
  { id: 3, name: "Career Fair 2026", date: "OCT 26 · 10:00", location: "Student Union", attendees: 412, club: "Career_Services", color: "border-foreground" },
  { id: 4, name: "Jazz Night @ The Cellar", date: "OCT 28 · 20:00", location: "The Cellar", attendees: 68, club: "Music_Society", color: "border-muted" },
  { id: 5, name: "Quantum Computing Talk", date: "NOV 02 · 16:00", location: "Physics 101", attendees: 94, club: "Quantum_Society", color: "border-accent" },
  { id: 6, name: "Open Mic Poetry", date: "NOV 04 · 19:30", location: "The Cellar", attendees: 33, club: "Lit_Circle", color: "border-muted" },
];

const CLUBS = [
  { name: "AI_Robotics", members: 248, tag: "TECH", color: "text-primary" },
  { name: "Design_Lab", members: 184, tag: "CREATIVE", color: "text-accent" },
  { name: "Quantum_Society", members: 92, tag: "SCIENCE", color: "text-primary" },
  { name: "Lit_Circle", members: 67, tag: "HUMANITIES", color: "text-foreground" },
  { name: "Music_Society", members: 156, tag: "ARTS", color: "text-accent" },
  { name: "Debate_Union", members: 89, tag: "POLITICS", color: "text-foreground" },
];

function EventsPage() {
  const [selected, setSelected] = useState<(typeof EVENTS)[number] | null>(null);
  const [rsvp, setRsvp] = useState<Set<number>>(new Set());

  const toggleRsvp = (id: number, name: string) => {
    setRsvp((s) => {
      const next = new Set(s);
      if (next.has(id)) { next.delete(id); toast(`RSVP_REVOKED // ${name}`); }
      else { next.add(id); toast.success(`RSVP_OK // ${name}`); }
      return next;
    });
  };

  return (
    <AppShell title="Events & Clubs" subtitle="CAMPUS_PULSE // LIVE">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Upcoming_Events_</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {EVENTS.map((e) => (
              <div key={e.id} className={`border border-border bg-card p-5 border-l-2 ${e.color} hover:border-l-foreground transition-colors cursor-pointer`}
                onClick={() => setSelected(e)}>
                <p className="font-mono text-[10px] text-accent mb-2">{e.date}</p>
                <h3 className="text-base font-bold mb-3">{e.name}</h3>
                <div className="space-y-1.5 text-[10px] font-mono text-muted-foreground mb-4">
                  <div className="flex items-center gap-2"><MapPin className="size-3" /> {e.location}</div>
                  <div className="flex items-center gap-2"><Users className="size-3" /> {e.attendees} attending · @{e.club}</div>
                </div>
                <button
                  onClick={(ev) => { ev.stopPropagation(); toggleRsvp(e.id, e.name); }}
                  className={`w-full py-2 font-mono text-[10px] border transition-colors ${
                    rsvp.has(e.id) ? "border-primary text-primary-foreground bg-primary" : "border-border hover:border-primary hover:text-primary"
                  }`}>
                  {rsvp.has(e.id) ? "RSVP_CONFIRMED ✓" : "RSVP_"}
                </button>
              </div>
            ))}
          </div>
        </div>

        <aside className="col-span-12 lg:col-span-4">
          <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Active_Clubs_</p>
          <div className="space-y-2">
            {CLUBS.map((c) => (
              <div key={c.name} className="border border-border bg-card p-4 hover:border-primary/40 transition-colors cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <p className={`font-mono text-sm font-bold ${c.color}`}>{c.name}</p>
                  <span className="text-[10px] font-mono text-muted-foreground">[{c.tag}]</span>
                </div>
                <p className="text-[10px] font-mono text-muted-foreground">{c.members} members</p>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Event Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setSelected(null)}>
          <div className="w-full max-w-lg border border-border bg-card animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border p-5">
              <p className="font-mono text-[10px] text-primary">EVENT_DETAILS_</p>
              <button onClick={() => setSelected(null)}><X className="size-4 text-muted-foreground hover:text-foreground" /></button>
            </div>
            <div className="aspect-video bg-zinc-900 grid-noise opacity-60 border-b border-border" />
            <div className="p-6">
              <p className="font-mono text-[10px] text-accent mb-2">{selected.date}</p>
              <h2 className="text-2xl font-black tracking-tight mb-4">{selected.name}</h2>
              <p className="text-sm text-muted-foreground mb-6">{selected.desc ?? "Event details coming soon. Hosted by the campus community."}</p>
              <div className="space-y-2 text-xs font-mono text-muted-foreground mb-6">
                <div className="flex items-center gap-2"><Calendar className="size-3.5" /> {selected.date}</div>
                <div className="flex items-center gap-2"><MapPin className="size-3.5" /> {selected.location}</div>
                <div className="flex items-center gap-2"><Users className="size-3.5" /> {selected.attendees} attending</div>
              </div>
              <button
                onClick={() => { toggleRsvp(selected.id, selected.name); setSelected(null); }}
                className="w-full py-3 bg-primary text-primary-foreground font-mono font-bold text-xs hover:bg-foreground transition-colors">
                {rsvp.has(selected.id) ? "CANCEL_RSVP_" : "RSVP_NOW_"}
              </button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
