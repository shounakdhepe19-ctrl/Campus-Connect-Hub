import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Log in // Campus Connect" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      toast.error(`AUTH_FAIL // ${error}`);
      return;
    }
    toast.success("AUTH_OK // SESSION_INITIATED");
    navigate({ to: "/dashboard" });
  };

  return (
    <AuthShell title="LOG_IN_" subtitle="ACCESS_THE_GRID" cta="INITIALIZE_SESSION_" loading={loading} onSubmit={onSubmit} mode="login">
      <Field label="EMAIL" type="email" value={email} onChange={setEmail} placeholder="you@university.edu" />
      <Field label="PASSWORD" type="password" value={password} onChange={setPassword} placeholder="••••••••••••" />
    </AuthShell>
  );
}

export function AuthShell({
  title, subtitle, cta, loading, onSubmit, mode, children,
}: {
  title: string; subtitle: string; cta: string; loading: boolean;
  onSubmit: (e: React.FormEvent) => void; mode: "login" | "signup";
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 border-r border-border bg-card relative overflow-hidden">
        <div className="absolute inset-0 grid-noise opacity-20" />
        <Link to="/" className="relative font-mono font-bold tracking-tighter flex items-center gap-2">
          <span className="size-2.5 bg-primary rounded-full" style={{ animation: "pulse-dot 1.6s ease-in-out infinite" }} />
          CAMPUS_CONNECT
        </Link>
        <div className="relative space-y-6">
          <p className="font-mono text-[10px] text-primary">// MANIFESTO_001</p>
          <p className="text-4xl font-black tracking-tighter leading-tight">
            EVERY GREAT CAMPUS RUNS ON SHARED <span className="text-gradient-sunset">KNOWLEDGE</span>.
          </p>
          <p className="font-mono text-xs text-muted-foreground max-w-xs">
            Join 12,400+ students operating on the new college OS.
          </p>
        </div>
        <p className="relative font-mono text-[10px] text-muted-foreground">v0.4_BETA // SECURED_BY_JWT</p>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-12">
        <div className="max-w-sm w-full mx-auto">
          <p className="font-mono text-[10px] text-primary mb-3">{subtitle}</p>
          <h1 className="text-4xl font-black tracking-tighter mb-8">{title}</h1>

          <form onSubmit={onSubmit} className="space-y-5">
            {children}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-primary-foreground font-mono font-black text-sm hover:bg-foreground transition-colors disabled:opacity-50"
            >
              {loading ? "PROCESSING_..." : cta}
            </button>
          </form>

          <p className="mt-8 font-mono text-xs text-muted-foreground text-center">
            {mode === "login" ? (
              <>NO_ACCOUNT? <Link to="/signup" className="text-primary hover:underline">SIGN_UP_</Link></>
            ) : (
              <>HAVE_ACCOUNT? <Link to="/login" className="text-primary hover:underline">LOG_IN_</Link></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Field({ label, type, placeholder, value, onChange }: {
  label: string; type: string; placeholder: string;
  value: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-2">{label}_</label>
      <input
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-card border border-border px-4 py-3 font-mono text-sm focus:outline-none focus:border-primary transition-colors"
      />
    </div>
  );
}
