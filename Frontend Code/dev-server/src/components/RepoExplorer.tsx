import { useState } from "react";
import { Github, GitBranch, Loader2, Sparkles, CheckCircle2, Database, Brain, FileCode2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const WEBHOOK = "https://developer656.app.n8n.cloud/webhook-test/get_github_url";

export type RepoStatus = {
  url: string;
  branch: string;
  indexed: boolean;
};

export function RepoExplorer({ onIndexed }: { onIndexed: (s: RepoStatus) => void }) {
  const [url, setUrl] = useState("https://github.com/MufaddalKheriwala/DiamondPricePrediction");
  const [branch, setBranch] = useState("main");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<RepoStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!url.trim()) {
      toast.error("Please enter a GitHub repository URL");
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ github_url: url, branch }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const status = { url, branch, indexed: true };
      setSuccess(status);
      onIndexed(status);
      toast.success("Repository indexed successfully", {
        description: "Vector database ready · Embeddings created",
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Failed to index repository";
      setError(msg);
      toast.error("Indexing failed", { description: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-strong relative overflow-hidden rounded-3xl p-6 md:p-8 shadow-card animate-fade-up">
      <div className="absolute inset-0 -z-10 opacity-60" style={{ background: "var(--gradient-glow)" }} />

      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
          <Github className="h-5 w-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Repository Explorer</h2>
          <p className="text-xs text-muted-foreground">Paste any public GitHub URL — we'll index, embed, and prepare it for AI Q&A.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-3 mb-4">
        <div className="relative group">
          <Github className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-[#93c5fd] transition-colors" />
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste GitHub Repository URL"
            className="w-full glass rounded-xl pl-11 pr-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40 transition-all"
          />
        </div>
        <div className="relative group">
          <GitBranch className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-[#c4b5fd] transition-colors" />
          <input
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            placeholder="branch"
            className="w-full glass rounded-xl pl-11 pr-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/40 transition-all"
          />
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className={cn(
          "relative group w-full md:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-sm font-semibold text-white",
          "gradient-primary transition-all duration-300",
          "disabled:opacity-60 disabled:cursor-not-allowed",
          !loading && "hover:scale-[1.015] animate-pulse-glow"
        )}
      >
        <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity gradient-primary blur-xl -z-10" />
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Indexing repository…
          </>
        ) : (
          <>
            <Sparkles className="h-4 w-4" />
            Explore Repository
          </>
        )}
      </button>

      {loading && (
        <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/5">
          <div className="h-full w-1/3 gradient-primary animate-shimmer" />
        </div>
      )}

      {success && (
        <div className="mt-6 animate-fade-up">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
            <span className="text-sm font-semibold text-foreground">Repository Indexed Successfully</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatusPill icon={CheckCircle2} label="Repository Ready" tone="emerald" />
            <StatusPill icon={Database} label="Vector DB Ready" tone="blue" />
            <StatusPill icon={FileCode2} label="Embeddings Created" tone="violet" />
            <StatusPill icon={Brain} label="AI Ready" tone="cyan" />
          </div>
        </div>
      )}

      {error && (
        <div className="mt-6 glass rounded-xl border border-red-500/30 p-4 animate-fade-up">
          <div className="text-sm font-semibold text-red-300">Couldn't index repository</div>
          <div className="text-xs text-muted-foreground mt-1">{error}</div>
        </div>
      )}
    </div>
  );
}

function StatusPill({
  icon: Icon,
  label,
  tone,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  tone: "emerald" | "blue" | "violet" | "cyan";
}) {
  const tones: Record<string, string> = {
    emerald: "text-emerald-300 bg-emerald-500/10 border-emerald-400/20",
    blue: "text-blue-300 bg-blue-500/10 border-blue-400/20",
    violet: "text-violet-300 bg-violet-500/10 border-violet-400/20",
    cyan: "text-cyan-300 bg-cyan-500/10 border-cyan-400/20",
  };
  return (
    <div className={cn("flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium", tones[tone])}>
      <Icon className="h-3.5 w-3.5" />
      {label}
    </div>
  );
}
