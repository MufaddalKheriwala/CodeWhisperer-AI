import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Toaster } from "sonner";
import { Sidebar } from "@/components/Sidebar";
import { BackgroundFX } from "@/components/BackgroundFX";
import { RepoExplorer, type RepoStatus } from "@/components/RepoExplorer";
import { Chat } from "@/components/Chat";
import { StatsCard } from "@/components/StatsCard";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "CodeWhisperer AI — Understand Any GitHub Repository Instantly" },
      {
        name: "description",
        content:
          "Premium AI platform to explore, query, and understand any GitHub repository — architecture, code, APIs, and dependencies — instantly.",
      },
    ],
  }),
});

function Home() {
  const [active, setActive] = useState("explorer");
  const [repo, setRepo] = useState<RepoStatus | null>(null);

  return (
    <div className="relative min-h-screen flex">
      <BackgroundFX />
      <Toaster theme="dark" position="top-right" richColors />

      <Sidebar active={active} onSelect={setActive} />

      <main className="flex-1 min-w-0">
        <div className="mx-auto max-w-7xl px-4 md:px-8 py-6 md:py-10">
          <Header repo={repo} />

          <div className="mt-8 grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-6">
            <div className="space-y-6 min-w-0">
              <RepoExplorer onIndexed={setRepo} />
              <Chat ready={!!repo} />
            </div>
            <div className="space-y-6">
              <StatsCard repo={repo} />
              <InfoCard />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Header({ repo }: { repo: RepoStatus | null }) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pl-12 lg:pl-0">
      <div>
        <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-[11px] text-muted-foreground mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {repo ? "Repository indexed · AI ready" : "Idle · Awaiting repository"}
        </div>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-gradient">
          AI GitHub Repository Explorer
        </h1>
        <p className="mt-2 text-sm md:text-[15px] text-muted-foreground max-w-2xl">
          Understand repository architecture, code, APIs, dependencies and project flow instantly using AI.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="glass rounded-full pl-3 pr-4 py-1.5 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[11px] font-medium text-foreground">Online</span>
        </div>
        <div className="relative">
          <div className="absolute inset-0 rounded-full blur-md opacity-60 gradient-primary" />
          <div className="relative h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-sm font-semibold text-white border border-white/20">
            MK
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard() {
  return (
    <div className="glass rounded-3xl p-6 relative overflow-hidden animate-fade-up">
      <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full blur-3xl opacity-40 gradient-primary" />
      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">How it works</div>
      <ol className="space-y-3 text-sm text-foreground/90">
        <Step n={1} title="Paste a GitHub URL" desc="We clone and parse the full repository tree." />
        <Step n={2} title="AI embedding & indexing" desc="Code chunks are vectorized for semantic recall." />
        <Step n={3} title="Ask anything" desc="Architecture, APIs, flows, dependencies — instantly." />
      </ol>
    </div>
  );
}

function Step({ n, title, desc }: { n: number; title: string; desc: string }) {
  return (
    <li className="flex gap-3">
      <div className="h-6 w-6 shrink-0 rounded-md gradient-primary text-white text-[11px] font-semibold flex items-center justify-center">
        {n}
      </div>
      <div>
        <div className="text-sm font-medium text-foreground">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
    </li>
  );
}
