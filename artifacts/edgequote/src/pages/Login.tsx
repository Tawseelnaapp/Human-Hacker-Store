import { useState, type FormEvent } from "react";
import { Zap } from "lucide-react";
import { Button, Input, Field, Card } from "@/components/ui";
import { apiPost, queryClient } from "@/lib/api";

export default function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await apiPost(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
        email,
        password,
        ...(mode === "register" ? { name } : {}),
      });
      await queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <Card className="w-full max-w-sm border-slate-800 bg-slate-900 p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-500 text-white">
            <Zap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">EdgeQuote</h1>
            <p className="text-sm text-slate-400">HVAC proposals that close deals</p>
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4">
          {mode === "register" && (
            <Field label="Your name" className="[&>label]:text-slate-300">
              <Input value={name} onChange={(e) => setName(e.target.value)} required className="border-slate-700 bg-slate-800 text-white" />
            </Field>
          )}
          <Field label="Email" className="[&>label]:text-slate-300">
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@company.com"
              className="border-slate-700 bg-slate-800 text-white"
            />
          </Field>
          <Field label="Password" className="[&>label]:text-slate-300">
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="border-slate-700 bg-slate-800 text-white"
            />
          </Field>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <Button type="submit" disabled={busy} className="w-full" size="lg">
            {mode === "login" ? "Sign in" : "Create account"}
          </Button>
        </form>
        <button
          onClick={() => setMode(mode === "login" ? "register" : "login")}
          className="mt-4 w-full text-center text-sm text-slate-400 hover:text-white"
        >
          {mode === "login" ? "First run? Create the owner account" : "Already set up? Sign in"}
        </button>
      </Card>
    </div>
  );
}
