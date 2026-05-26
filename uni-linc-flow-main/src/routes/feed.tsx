import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AppShell } from "@/components/app-shell";
import { Heart, MessageCircle, Share2, ImageIcon, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { uploadFile } from "@/lib/upload";

export const Route = createFileRoute("/feed")({
  head: () => ({ meta: [{ title: "Feed // Campus Connect" }] }),
  component: FeedPage,
});

const CATEGORIES = ["ALL", "ANNOUNCEMENT", "STUDY", "EVENT", "QUESTION", "OFFTOPIC"] as const;

type Post = {
  id: string;
  user_id: string;
  category: string;
  content: string;
  image_url: string | null;
  created_at: string;
  profiles?: { full_name: string | null } | null;
};

function FeedPage() {
  const qc = useQueryClient();
  const { user } = useAuth();
  const [cat, setCat] = useState<string>("ALL");
  const [draft, setDraft] = useState("");
  const [postCat, setPostCat] = useState<string>("OFFTOPIC");
  const [file, setFile] = useState<File | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const { data: posts = [], isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: async (): Promise<Post[]> => {
      const { data, error } = await supabase
        .from("posts")
        .select("*, profiles(full_name)")
        .order("created_at", { ascending: false })
        .limit(50);
      if (error) throw error;
      return (data as unknown as Post[]) ?? [];
    },
  });

  const createPost = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error("Not authenticated");
      if (!draft.trim()) throw new Error("Empty post");
      let image_url: string | null = null;
      if (file) image_url = await uploadFile("posts", user.id, file);
      const { error } = await supabase.from("posts").insert({
        user_id: user.id,
        content: draft.trim(),
        category: postCat,
        image_url,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setDraft("");
      setFile(null);
      if (fileRef.current) fileRef.current.value = "";
      toast.success("POST_BROADCAST_OK");
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (e: Error) => toast.error(`POST_FAIL // ${e.message}`),
  });

  const filtered = cat === "ALL" ? posts : posts.filter((p) => p.category === cat);

  const timeAgo = (iso: string) => {
    const d = (Date.now() - new Date(iso).getTime()) / 1000;
    if (d < 60) return "now";
    if (d < 3600) return `${Math.floor(d / 60)}m`;
    if (d < 86400) return `${Math.floor(d / 3600)}h`;
    return `${Math.floor(d / 86400)}d`;
  };

  return (
    <AppShell title="Student Feed" subtitle="LIVE_STREAM // FILTER_ACTIVE">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-4">
          <div className="border border-border bg-card p-5">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="// Broadcast a thought, question, or resource..."
              rows={3}
              maxLength={1000}
              className="w-full bg-transparent font-mono text-sm focus:outline-none resize-none placeholder:text-muted-foreground"
            />
            {file && (
              <div className="flex items-center justify-between bg-muted/30 border border-border px-3 py-2 mb-2 mt-2">
                <span className="text-[10px] font-mono truncate">{file.name}</span>
                <button onClick={() => { setFile(null); if (fileRef.current) fileRef.current.value = ""; }} className="text-muted-foreground hover:text-destructive">
                  <X className="size-3" />
                </button>
              </div>
            )}
            <div className="flex items-center justify-between border-t border-border pt-3 mt-2 gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
                <button onClick={() => fileRef.current?.click()} className="text-muted-foreground hover:text-primary p-1.5 border border-border">
                  <ImageIcon className="size-4" />
                </button>
                <select value={postCat} onChange={(e) => setPostCat(e.target.value)}
                  className="bg-background border border-border px-2 py-1.5 font-mono text-[10px] focus:outline-none focus:border-primary">
                  {CATEGORIES.filter((c) => c !== "ALL").map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <button
                onClick={() => createPost.mutate()}
                disabled={createPost.isPending || !draft.trim()}
                className="bg-primary text-primary-foreground px-5 py-2 font-mono text-xs font-bold hover:bg-foreground transition-colors disabled:opacity-50"
              >
                {createPost.isPending ? "POSTING_..." : "POST_"}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-3 py-1.5 font-mono text-[10px] border transition-colors ${
                  cat === c ? "border-primary text-primary bg-primary/5" : "border-border text-muted-foreground hover:text-foreground"
                }`}>{c}</button>
            ))}
          </div>

          {isLoading && <p className="font-mono text-xs text-muted-foreground py-8 text-center">LOADING_FEED...</p>}
          {!isLoading && filtered.length === 0 && (
            <p className="font-mono text-xs text-muted-foreground py-12 text-center">// NO_POSTS_YET — be the first to broadcast.</p>
          )}

          {filtered.map((p) => (
            <article key={p.id} className="border border-border bg-card p-5 hover:border-border/80">
              <header className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="size-9 bg-primary/20 border border-primary/40 rounded-full grid place-items-center font-mono text-[10px] font-bold text-primary">
                    {(p.profiles?.full_name || "U").slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{p.profiles?.full_name || "Student"}</p>
                    <p className="text-[10px] font-mono text-muted-foreground">{timeAgo(p.created_at)} ago</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-primary border border-primary/30 bg-primary/5 px-2 py-0.5">[{p.category}]</span>
              </header>
              <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">{p.content}</p>
              {p.image_url && (
                <img src={p.image_url} alt="post" className="mt-4 w-full max-h-96 object-cover border border-border" />
              )}
              <footer className="flex items-center gap-6 mt-4 pt-3 border-t border-border text-muted-foreground">
                <button className="flex items-center gap-1.5 text-xs hover:text-primary"><Heart className="size-3.5" /></button>
                <button className="flex items-center gap-1.5 text-xs hover:text-primary"><MessageCircle className="size-3.5" /></button>
                <button className="flex items-center gap-1.5 text-xs hover:text-primary ml-auto"><Share2 className="size-3.5" /></button>
              </footer>
            </article>
          ))}
        </div>

        <aside className="col-span-12 lg:col-span-4 space-y-4">
          <div className="border border-border bg-card p-5">
            <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Trending_Tags_</p>
            <div className="space-y-2">
              {["#finals_week", "#hackathon_24", "#career_fair", "#study_grind", "#campus_life"].map((t) => (
                <div key={t} className="flex justify-between text-xs font-mono hover:text-primary cursor-pointer">
                  <span>{t}</span>
                  <span className="text-muted-foreground">{Math.floor(Math.random() * 200) + 50}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
