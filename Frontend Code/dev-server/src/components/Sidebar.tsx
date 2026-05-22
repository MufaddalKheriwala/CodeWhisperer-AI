import { useState } from "react";
import { FolderGit2, MessageSquareCode, BarChart3, Settings, Sparkles, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { id: "explorer", label: "Repository Explorer", icon: FolderGit2 },
  { id: "chat", label: "AI Chat", icon: MessageSquareCode },
  { id: "insights", label: "Repository Insights", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* mobile toggle */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 glass rounded-xl p-2.5 text-foreground"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen w-72 shrink-0 transition-transform duration-300",
          "glass-strong border-r border-white/10",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex h-full flex-col p-5">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 rounded-xl blur-md opacity-70 gradient-primary" />
                <div className="relative h-10 w-10 rounded-xl gradient-primary flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground tracking-tight">CodeWhisperer</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">AI · v1.0</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="lg:hidden text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-1.5">
            {NAV.map((item) => {
              const Icon = item.icon;
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelect(item.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "group relative w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-all duration-200",
                    isActive
                      ? "bg-white/[0.06] text-foreground"
                      : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full gradient-primary shadow-glow" />
                  )}
                  <Icon
                    className={cn(
                      "h-4 w-4 transition-transform group-hover:scale-110",
                      isActive ? "text-[#93c5fd]" : ""
                    )}
                  />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="glass rounded-2xl p-4 mt-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-foreground">AI Engine Online</span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              Vector index synced. Embeddings ready for semantic search.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
