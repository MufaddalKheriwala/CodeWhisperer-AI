import { Database, FileCode2, Brain, GitBranch, CheckCircle2, Search } from "lucide-react";
import type { RepoStatus } from "./RepoExplorer";

export function StatsCard({ repo }: { repo: RepoStatus | null }) {
  const name = repo ? repo.url.replace(/^https?:\/\/github\.com\//, "").replace(/\.git$/, "") : "—";
  const items = [
    { icon: GitBranch, label: "Branch", value: repo?.branch ?? "—" },
    { icon: Brain, label: "AI Status", value: repo ? "Ready" : "Idle" },
    { icon: CheckCircle2, label: "Indexed", value: repo ? "Yes" : "No" },
    { icon: FileCode2, label: "Files Processed", value: repo ? "All" : "—" },
    { icon: Database, label: "Vector DB", value: repo ? "Synced" : "—" },
    { icon: Search, label: "Semantic Search", value: repo ? "Enabled" : "—" },
  ];

  return (
    <div className="glass-strong rounded-3xl p-6 animate-fade-up">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-1">Repository</div>
          <div className="text-sm font-semibold text-foreground truncate max-w-[280px]">{name}</div>
        </div>
        <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center">
          <Database className="h-4 w-4 text-white" />
        </div>
      </div>
      <div className="space-y-2.5">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <div
              key={it.label}
              className="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-white/[0.04] transition-colors"
            >
              <span className="flex items-center gap-2.5 text-xs text-muted-foreground">
                <Icon className="h-3.5 w-3.5" />
                {it.label}
              </span>
              <span className="text-xs font-medium text-foreground">{it.value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
