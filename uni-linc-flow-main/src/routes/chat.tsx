import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { AppShell } from "@/components/app-shell";
import { Send, Search } from "lucide-react";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "Chat // Campus Connect" }] }),
  component: ChatPage,
});

const FRIENDS = [
  { id: 1, name: "Sarah Chen", handle: "@sarah_eng", online: true, last: "got the notes ✓", unread: 2 },
  { id: 2, name: "Marco Vidal", handle: "@marco_v", online: true, last: "lab @ 8?", unread: 0 },
  { id: 3, name: "Priya Anand", handle: "@priya.anand", online: false, last: "see you tmrw", unread: 0 },
  { id: 4, name: "Ada Lovelace", handle: "@ada.lovelace", online: true, last: "pushed v3", unread: 1 },
  { id: 5, name: "Grace Hopper", handle: "@grace.h", online: false, last: "fixed the bug", unread: 0 },
];

type Msg = { id: number; from: "me" | "them"; body: string; time: string };

const SEED: Record<number, Msg[]> = {
  1: [
    { id: 1, from: "them", body: "yo, did you upload the CS402 notes?", time: "14:02" },
    { id: 2, from: "me", body: "yeah just pushed v3 to the vault", time: "14:03" },
    { id: 3, from: "them", body: "got the notes ✓ legend", time: "14:05" },
  ],
  2: [{ id: 1, from: "them", body: "lab @ 8?", time: "12:44" }],
  3: [{ id: 1, from: "them", body: "see you tmrw", time: "yesterday" }],
  4: [{ id: 1, from: "them", body: "pushed v3 of the LA sheet", time: "11:20" }],
  5: [{ id: 1, from: "them", body: "fixed the bug. it was a race condition", time: "mon" }],
};

function ChatPage() {
  const [activeId, setActiveId] = useState(1);
  const [messages, setMessages] = useState<Record<number, Msg[]>>(SEED);
  const [draft, setDraft] = useState("");
  const [q, setQ] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const active = FRIENDS.find((f) => f.id === activeId)!;
  const thread = messages[activeId] ?? [];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [thread.length, activeId]);

  const send = () => {
    if (!draft.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((m) => ({
      ...m,
      [activeId]: [...(m[activeId] ?? []), { id: Date.now(), from: "me", body: draft, time: now }],
    }));
    setDraft("");
    setTimeout(() => {
      setMessages((m) => ({
        ...m,
        [activeId]: [...(m[activeId] ?? []), { id: Date.now() + 1, from: "them", body: "ack_received ✓", time: now }],
      }));
    }, 800);
  };

  const filtered = FRIENDS.filter((f) => f.name.toLowerCase().includes(q.toLowerCase()) || f.handle.includes(q));

  return (
    <AppShell title="Chat" subtitle="DIRECT_LINE // ENCRYPTED">
      <div className="border border-border bg-card grid grid-cols-12 h-[calc(100vh-12rem)] overflow-hidden">
        {/* Friend list */}
        <aside className="col-span-12 sm:col-span-4 lg:col-span-3 border-r border-border flex flex-col">
          <div className="p-3 border-b border-border flex items-center gap-2">
            <Search className="size-3.5 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="// search nodes..."
              className="flex-1 bg-transparent font-mono text-xs focus:outline-none placeholder:text-muted-foreground" />
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.map((f) => (
              <button key={f.id} onClick={() => setActiveId(f.id)}
                className={`w-full text-left p-3 border-b border-border flex items-center gap-3 transition-colors ${
                  activeId === f.id ? "bg-primary/5 border-l-2 border-l-primary" : "border-l-2 border-l-transparent hover:bg-muted/30"
                }`}>
                <div className="relative shrink-0">
                  <div className="size-9 bg-zinc-800 border border-border rounded-full" />
                  {f.online && <span className="absolute bottom-0 right-0 size-2 bg-primary rounded-full border border-card" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <p className="text-xs font-bold truncate">{f.name}</p>
                    {f.unread > 0 && <span className="text-[10px] font-mono bg-primary text-primary-foreground px-1.5">{f.unread}</span>}
                  </div>
                  <p className="text-[10px] font-mono text-muted-foreground truncate">{f.last}</p>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Conversation */}
        <section className="col-span-12 sm:col-span-8 lg:col-span-9 flex flex-col min-w-0">
          <header className="h-14 border-b border-border px-4 flex items-center gap-3">
            <div className="relative">
              <div className="size-8 bg-zinc-800 border border-border rounded-full" />
              {active.online && <span className="absolute bottom-0 right-0 size-2 bg-primary rounded-full border border-card" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{active.name}</p>
              <p className="text-[10px] font-mono text-muted-foreground">{active.online ? "ONLINE_NOW" : "OFFLINE"}</p>
            </div>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {thread.map((m) => (
              <div key={m.id} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] px-3 py-2 ${
                  m.from === "me" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground border border-border"
                }`}>
                  <p className="text-sm">{m.body}</p>
                  <p className="text-[9px] font-mono opacity-60 mt-1">{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-border p-3 flex items-center gap-2">
            <input value={draft} onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="// type a message..."
              className="flex-1 bg-background border border-border px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary" />
            <button onClick={send} className="bg-primary text-primary-foreground p-2 hover:bg-foreground transition-colors">
              <Send className="size-4" />
            </button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
