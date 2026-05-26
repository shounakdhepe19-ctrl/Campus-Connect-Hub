import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { AuthShell, Field } from "./login";
import { useAuth } from "@/hooks/use-auth";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Sign up // Campus Connect" }] }),
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 6) {
      toast.error("PASSWORD must be at least 6 characters");
      return;
    }
    setLoading(true);
    const { error } = await signUp(email, password, name);
    setLoading(false);
    if (error) {
      toast.error(`SIGNUP_FAIL // ${error}`);
      return;
    }
    toast.success("ACCOUNT_FORGED // WELCOME_TO_THE_GRID");
    navigate({ to: "/dashboard" });
  };

  return (
    <AuthShell title="JOIN_NOW_" subtitle="FORGE_YOUR_NODE" cta="CREATE_ACCOUNT_" loading={loading} onSubmit={onSubmit} mode="signup">
      <Field label="FULL_NAME" type="text" value={name} onChange={setName} placeholder="ada.lovelace" />
      <Field label="EMAIL" type="email" value={email} onChange={setEmail} placeholder="you@university.edu" />
      <Field label="PASSWORD" type="password" value={password} onChange={setPassword} placeholder="min 6 characters" />
    </AuthShell>
  );
}
