import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { Search, MapPin, Clock, Plus, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { uploadFile } from "@/lib/upload";

export const Route = createFileRoute("/lost-found")({
  head: () => ({ meta: [{ title: "Lost & Found // Campus Connect" }] }),
  component: LostFoundPage,
});

type Status = "LOST" | "FOUND" | "RECOVERED";

type Item = {
  id: string;
  user_id: string;
  title: string;
  status: Status;
  location: string;
  description: string | null;
  contact: string | null;
  image_url: string | null;
  created_at: string;
  profiles?: { full_name: string | null } | null;
};

const STATUS_CFG: Record<Status, { color: string; bg: string }> = {
  LOST: { color: "text-destructive", bg: "border-destructive/40 bg-destructive/5" },
  FOUND: { color: "text-primary", bg: "border-primary/40 bg-primary/5" },
  RECOVERED: { color: "text-muted-foreground", bg: "border-border bg-muted/30" },
};

function LostFoundPage() {
  const qc = useQueryClient();
  const { user } = useAuth();
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | Status>("ALL");
  const [showForm, setShowForm] = useState(false);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["lost-found"],
    queryFn: async (): Promise<Item[]> => {
      const { data, error } = await supabase
        .from("lost_found_items")
        .select("*, profiles(full_name)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data as unknown as Item[]) ?? [];
    },
  });

  const filtered = items.filter(
    (i) => (statusFilter === "ALL" || i.status === statusFilter) &&
      (q === "" || i.title.toLowerCase().includes(q.toLowerCase()) || i.location.toLowerCase().includes(q.toLowerCase()))
  );

  const timeAgo = (iso: string) => {
    const d = (Date.now() - new Date(iso).getTime()) / 1000;
    if (d < 3600) return `${Math.floor(d / 60)}m ago`;
    if (d < 86400) return `${Math.floor(d / 3600)}h ago`;
    return `${Math.floor(d / 86400)}d ago`;
  };

  return (
    <AppShell title="Lost & Found" subtitle="RECOVERY_OPS // CAMPUS_WIDE">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 flex items-center border border-border bg-card px-4">
          <Search className="size-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="// Search by item or location..."
            className="flex-1 bg-transparent px-3 py-3 font-mono text-sm focus:outline-none" />
        </div>
        <button onClick={() => setShowForm(true)}
          className="bg-primary text-primary-foreground px-5 py-3 font-mono text-xs font-bold hover:bg-foreground transition-colors flex items-center gap-2">
          <Plus className="size-3.5" /> REPORT_ITEM_
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {(["ALL", "LOST", "FOUND", "RECOVERED"] as const).map((s) => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 font-mono text-[10px] border transition-colors ${
              statusFilter === s ? "border-primary text-primary bg-primary/5" : "border-border text-muted-foreground hover:text-foreground"
            }`}>{s}</button>
        ))}
      </div>

      {isLoading && <p className="font-mono text-xs text-muted-foreground py-8 text-center">LOADING...</p>}
      {!isLoading && filtered.length === 0 && (
        <p className="font-mono text-xs text-muted-foreground py-12 text-center">// NO_ITEMS_REPORTED_YET</p>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((i) => {
          const cfg = STATUS_CFG[i.status];
          return (
            <div key={i.id} className="border border-border bg-card overflow-hidden group hover:border-border/60 transition-colors">
              <div className="aspect-video bg-zinc-900 border-b border-border relative overflow-hidden">
                {i.image_url ? (
                  <img src={i.image_url} alt={i.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="absolute inset-0 grid-noise opacity-60" />
                )}
                <span className={`absolute top-3 left-3 text-[10px] font-mono px-2 py-1 border ${cfg.bg} ${cfg.color}`}>
                  [{i.status}]
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-sm mb-2 group-hover:text-primary transition-colors">{i.title}</h3>
                {i.description && <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{i.description}</p>}
                <div className="space-y-1.5 text-[10px] font-mono text-muted-foreground">
                  <div className="flex items-center gap-2"><MapPin className="size-3" /> {i.location}</div>
                  <div className="flex items-center gap-2"><Clock className="size-3" /> {timeAgo(i.created_at)} · by {i.profiles?.full_name || "anon"}</div>
                </div>
                {i.contact && (
                  <a href={`mailto:${i.contact}`}
                    className="block text-center w-full mt-4 py-2 border border-border font-mono text-[10px] hover:border-primary hover:text-primary transition-colors">
                    CONTACT_{i.contact}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showForm && user && (
        <ReportForm
          userId={user.id}
          onClose={() => setShowForm(false)}
          onSuccess={() => {
            setShowForm(false);
            qc.invalidateQueries({ queryKey: ["lost-found"] });
          }}
        />
      )}
    </AppShell>
  );
}

function ReportForm({ userId, onClose, onSuccess }: { userId: string; onClose: () => void; onSuccess: () => void }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<Status>("LOST");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [contact, setContact] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const submit = useMutation({
    mutationFn: async () => {
      if (!title.trim() || !location.trim()) throw new Error("Title & location required");
      let image_url: string | null = null;
      if (file) image_url = await uploadFile("lost-found", userId, file);
      const { error } = await supabase.from("lost_found_items").insert({
        user_id: userId,
        title: title.trim(),
        status,
        location: location.trim(),
        description: description.trim() || null,
        contact: contact.trim() || null,
        image_url,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("ITEM_REPORTED");
      onSuccess();
    },
    onError: (e: Error) => toast.error(`FAIL // ${e.message}`),
  });

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm grid place-items-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-card border border-border w-full max-w-md p-6 my-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">REPORT_ITEM_</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); submit.mutate(); }} className="space-y-3">
          <div className="flex gap-2">
            {(["LOST", "FOUND", "RECOVERED"] as const).map((s) => (
              <button key={s} type="button" onClick={() => setStatus(s)}
                className={`flex-1 px-3 py-2 font-mono text-[10px] border transition-colors ${
                  status === s ? "border-primary text-primary bg-primary/5" : "border-border text-muted-foreground"
                }`}>{s}</button>
            ))}
          </div>
          <FormInput label="TITLE" value={title} onChange={setTitle} placeholder="e.g. MacBook Air silver" maxLength={120} required />
          <FormInput label="LOCATION" value={location} onChange={setLocation} placeholder="e.g. Library Floor 3" maxLength={120} required />
          <FormTextarea label="DESCRIPTION" value={description} onChange={setDescription} placeholder="Distinguishing features..." maxLength={500} />
          <FormInput label="CONTACT_(email/handle)" value={contact} onChange={setContact} placeholder="you@university.edu" maxLength={120} />
          <div>
            <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">PHOTO_</label>
            <input ref={fileRef} type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="w-full bg-background border border-border px-3 py-2 font-mono text-xs file:bg-primary file:text-primary-foreground file:border-0 file:px-3 file:py-1 file:mr-3 file:font-mono file:text-[10px] file:font-bold" />
          </div>
          <button type="submit" disabled={submit.isPending}
            className="w-full py-3 bg-primary text-primary-foreground font-mono font-black text-sm hover:bg-foreground transition-colors disabled:opacity-50">
            {submit.isPending ? "SUBMITTING_..." : "SUBMIT_REPORT_"}
          </button>
        </form>
      </div>
    </div>
  );
}

function FormInput({ label, value, onChange, placeholder, maxLength, required }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; maxLength?: number; required?: boolean }) {
  return (
    <div>
      <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">{label}_</label>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} maxLength={maxLength} required={required}
        className="w-full bg-background border border-border px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary" />
    </div>
  );
}
function FormTextarea({ label, value, onChange, placeholder, maxLength }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; maxLength?: number }) {
  return (
    <div>
      <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">{label}_</label>
      <textarea value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} maxLength={maxLength} rows={3}
        className="w-full bg-background border border-border px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary resize-none" />
    </div>
  );
}
