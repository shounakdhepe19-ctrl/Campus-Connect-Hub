import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { Download, FileText, Upload, Search, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { uploadFile } from "@/lib/upload";

export const Route = createFileRoute("/notes")({
  head: () => ({ meta: [{ title: "Vault Notes // Campus Connect" }] }),
  component: NotesPage,
});

const SUBJECTS = ["ALL", "CS", "MATH", "PHYS", "ECON", "BIO", "OTHER"] as const;
const SEMS = ["ANY", "F25", "S26", "F26", "S27"] as const;

type Note = {
  id: string;
  user_id: string;
  title: string;
  subject: string | null;
  semester: string | null;
  description: string | null;
  file_url: string;
  file_name: string | null;
  file_size: number | null;
  created_at: string;
  profiles?: { full_name: string | null } | null;
};

function formatSize(b: number | null) {
  if (!b) return "—";
  if (b < 1024) return `${b}B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)}KB`;
  return `${(b / 1024 / 1024).toFixed(1)}MB`;
}

function NotesPage() {
  const qc = useQueryClient();
  const { user } = useAuth();
  const [subj, setSubj] = useState<string>("ALL");
  const [sem, setSem] = useState<string>("ANY");
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);

  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["notes"],
    queryFn: async (): Promise<Note[]> => {
      const { data, error } = await supabase
        .from("notes")
        .select("*, profiles(full_name)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data as unknown as Note[]) ?? [];
    },
  });

  const filtered = notes.filter(
    (n) =>
      (subj === "ALL" || n.subject === subj) &&
      (sem === "ANY" || n.semester === sem) &&
      (q === "" || n.title.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <AppShell title="Vault Notes" subtitle={`RESOURCE_REPOSITORY // ${notes.length} ENTRIES`}>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 flex items-center border border-border bg-card px-4">
          <Search className="size-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="// Search vault by title..."
            className="flex-1 bg-transparent px-3 py-3 font-mono text-sm focus:outline-none placeholder:text-muted-foreground" />
        </div>
        <button onClick={() => setShowForm(true)}
          className="bg-primary text-primary-foreground px-5 py-3 font-mono text-xs font-bold hover:bg-foreground transition-colors flex items-center gap-2">
          <Upload className="size-3.5" /> UPLOAD_NOTE_
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {SUBJECTS.map((s) => (
          <button key={s} onClick={() => setSubj(s)}
            className={`px-3 py-1.5 font-mono text-[10px] border transition-colors ${
              subj === s ? "border-primary text-primary bg-primary/5" : "border-border text-muted-foreground hover:text-foreground"
            }`}>{s}</button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {SEMS.map((s) => (
          <button key={s} onClick={() => setSem(s)}
            className={`px-3 py-1.5 font-mono text-[10px] border transition-colors ${
              sem === s ? "border-accent text-accent bg-accent/5" : "border-border text-muted-foreground hover:text-foreground"
            }`}>SEM:{s}</button>
        ))}
      </div>

      {isLoading && <p className="font-mono text-xs text-muted-foreground py-8 text-center">LOADING_VAULT...</p>}
      {!isLoading && filtered.length === 0 && (
        <p className="font-mono text-xs text-muted-foreground py-12 text-center">// VAULT_EMPTY — upload the first note.</p>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((n) => (
          <div key={n.id} className="border border-border bg-card p-5 hover:border-primary/40 transition-colors group">
            <div className="flex items-start justify-between mb-4">
              <div className="size-10 border border-primary/30 bg-primary/5 grid place-items-center text-primary">
                <FileText className="size-4" />
              </div>
              <span className="text-[10px] font-mono text-muted-foreground">{formatSize(n.file_size)}</span>
            </div>
            <p className="font-mono text-[10px] text-accent mb-1">{n.subject || "—"} · SEM_{n.semester || "ANY"}</p>
            <h3 className="text-sm font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">{n.title}</h3>
            <p className="text-[10px] font-mono text-muted-foreground mb-4">by {n.profiles?.full_name || "anon"}</p>
            <a href={n.file_url} target="_blank" rel="noopener noreferrer" download
              className="w-full py-2 border border-border font-mono text-[10px] hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors flex items-center justify-center gap-2">
              <Download className="size-3" /> DOWNLOAD_
            </a>
          </div>
        ))}
      </div>

      {showForm && user && (
        <UploadForm
          userId={user.id}
          onClose={() => setShowForm(false)}
          onSuccess={() => { setShowForm(false); qc.invalidateQueries({ queryKey: ["notes"] }); }}
        />
      )}
    </AppShell>
  );
}

function UploadForm({ userId, onClose, onSuccess }: { userId: string; onClose: () => void; onSuccess: () => void }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("CS");
  const [semester, setSemester] = useState("F26");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const submit = useMutation({
    mutationFn: async () => {
      if (!title.trim()) throw new Error("Title required");
      if (!file) throw new Error("File required");
      if (file.size > 20 * 1024 * 1024) throw new Error("File must be < 20MB");
      const file_url = await uploadFile("notes", userId, file);
      const { error } = await supabase.from("notes").insert({
        user_id: userId,
        title: title.trim(),
        subject,
        semester,
        description: description.trim() || null,
        file_url,
        file_name: file.name,
        file_size: file.size,
      });
      if (error) throw error;
    },
    onSuccess: () => { toast.success("NOTE_UPLOADED"); onSuccess(); },
    onError: (e: Error) => toast.error(`UPLOAD_FAIL // ${e.message}`),
  });

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm grid place-items-center p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-card border border-border w-full max-w-md p-6 my-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-lg">UPLOAD_NOTE_</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X className="size-4" /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); submit.mutate(); }} className="space-y-3">
          <div>
            <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">TITLE_</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={150}
              placeholder="e.g. Algorithms Midterm Recap"
              className="w-full bg-background border border-border px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">SUBJECT_</label>
              <select value={subject} onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary">
                {SUBJECTS.filter((s) => s !== "ALL").map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">SEMESTER_</label>
              <select value={semester} onChange={(e) => setSemester(e.target.value)}
                className="w-full bg-background border border-border px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary">
                {SEMS.filter((s) => s !== "ANY").map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">DESCRIPTION_</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} maxLength={500} rows={3}
              placeholder="What's in this note pack?"
              className="w-full bg-background border border-border px-3 py-2 font-mono text-sm focus:outline-none focus:border-primary resize-none" />
          </div>
          <div>
            <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">FILE_ (max 20MB)_</label>
            <input ref={fileRef} type="file" required onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="w-full bg-background border border-border px-3 py-2 font-mono text-xs file:bg-primary file:text-primary-foreground file:border-0 file:px-3 file:py-1 file:mr-3 file:font-mono file:text-[10px] file:font-bold" />
            {file && <p className="mt-2 text-[10px] font-mono text-muted-foreground">{file.name} · {formatSize(file.size)}</p>}
          </div>
          <button type="submit" disabled={submit.isPending}
            className="w-full py-3 bg-primary text-primary-foreground font-mono font-black text-sm hover:bg-foreground transition-colors disabled:opacity-50">
            {submit.isPending ? "UPLOADING_..." : "UPLOAD_TO_VAULT_"}
          </button>
        </form>
      </div>
    </div>
  );
}
