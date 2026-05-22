import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, Copy, Check, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const WEBHOOK = "https://developer656.app.n8n.cloud/webhook-test/get_user_query";
const SESSION_ID = "session4";

type Msg = { id: string; role: "user" | "ai"; content: string };

const SUGGESTIONS = [
  "Explain the overall project architecture",
  "List all API endpoints and their purpose",
  "What are the main dependencies?",
  "Walk me through the data flow",
];

export function Chat({ ready }: { ready: boolean }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const send = async (text?: string) => {
    const q = (text ?? input).trim();
    if (!q || thinking) return;
    const userMsg: Msg = { id: crypto.randomUUID(), role: "user", content: q };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);
    try {
      const res = await fetch(WEBHOOK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_query: q, user_session_id: SESSION_ID }),
      });
      const raw = await res.text();
      let output = "";
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed[0]?.output) output = String(parsed[0].output);
        else if (parsed?.output) output = String(parsed.output);
        else output = raw;
      } catch {
        output = raw;
      }
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "ai", content: output || "_(empty response)_" }]);
    } catch (e) {
      toast.error("Request failed", {
        description: e instanceof Error ? e.message : "Unknown error",
      });
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: "ai", content: "⚠️ Couldn't reach the AI service. Please try again." },
      ]);
    } finally {
      setThinking(false);
    }
  };

  return (
    <div className="glass-strong rounded-3xl flex flex-col h-[640px] overflow-hidden animate-fade-up">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground">AI Chat</div>
            <div className="text-[10px] text-muted-foreground">Session · {SESSION_ID}</div>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Streaming-ready
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-4 md:px-6 py-6 space-y-5">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="relative mb-5">
              <div className="absolute inset-0 rounded-2xl blur-2xl opacity-60 gradient-primary" />
              <div className="relative h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gradient mb-1.5">Ask anything about this repo</h3>
            <p className="text-sm text-muted-foreground max-w-md mb-6">
              Architecture, functions, files, APIs, dependencies, workflows — your AI co-pilot has read the whole codebase.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="glass rounded-xl px-4 py-2.5 text-xs text-left text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <Bubble key={m.id} msg={m} />
        ))}

        {thinking && (
          <div className="flex items-start gap-3 animate-fade-up">
            <div className="h-8 w-8 shrink-0 rounded-lg gradient-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div className="glass rounded-2xl px-4 py-3 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">AI analyzing repository</span>
              <span className="flex gap-1">
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#93c5fd]" />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#c4b5fd]" style={{ animationDelay: "0.15s" }} />
                <span className="typing-dot h-1.5 w-1.5 rounded-full bg-[#a78bfa]" style={{ animationDelay: "0.3s" }} />
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-white/5 p-3 md:p-4">
        <div className="glass rounded-2xl flex items-end gap-2 p-2 focus-within:ring-2 focus-within:ring-[#3B82F6]/30 transition-all">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            rows={1}
            placeholder={
              ready
                ? "Ask anything about repository architecture, functions, files, APIs, dependencies, workflows, project structure..."
                : "Index a repository first, or ask anything about a previously indexed repo..."
            }
            className="flex-1 resize-none bg-transparent px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none max-h-32"
          />
          <button
            onClick={() => send()}
            disabled={!input.trim() || thinking}
            className={cn(
              "h-10 w-10 shrink-0 rounded-xl flex items-center justify-center text-white transition-all",
              "gradient-primary disabled:opacity-40 disabled:cursor-not-allowed",
              input.trim() && !thinking && "hover:scale-105 shadow-glow"
            )}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Bubble({ msg }: { msg: Msg }) {
  const isUser = msg.role === "user";
  return (
    <div className={cn("flex items-start gap-3 animate-fade-up", isUser && "flex-row-reverse")}>
      <div
        className={cn(
          "h-8 w-8 shrink-0 rounded-lg flex items-center justify-center",
          isUser ? "bg-white/10" : "gradient-primary"
        )}
      >
        {isUser ? <User className="h-4 w-4 text-foreground" /> : <Sparkles className="h-4 w-4 text-white" />}
      </div>
      <div
        className={cn(
          "max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "gradient-primary text-white rounded-tr-sm"
            : "glass text-foreground rounded-tl-sm"
        )}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{msg.content}</p>
        ) : (
          <div className="prose-chat">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code(props) {
                  const { className, children, ...rest } = props as {
                    className?: string;
                    children?: React.ReactNode;
                  };
                  const match = /language-(\w+)/.exec(className || "");
                  const inline = !match;
                  if (inline) {
                    return (
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-[0.85em] text-[#c4b5fd]" {...rest}>
                        {children}
                      </code>
                    );
                  }
                  return <CodeBlock language={match[1]} code={String(children).replace(/\n$/, "")} />;
                },
                a({ children, href }) {
                  return (
                    <a href={href} target="_blank" rel="noreferrer" className="text-[#93c5fd] underline underline-offset-2">
                      {children}
                    </a>
                  );
                },
                p({ children }) {
                  return <p className="my-2 first:mt-0 last:mb-0">{children}</p>;
                },
                ul({ children }) {
                  return <ul className="my-2 ml-5 list-disc space-y-1">{children}</ul>;
                },
                ol({ children }) {
                  return <ol className="my-2 ml-5 list-decimal space-y-1">{children}</ol>;
                },
                h1: ({ children }) => <h3 className="text-base font-semibold mt-3 mb-1.5">{children}</h3>,
                h2: ({ children }) => <h4 className="text-sm font-semibold mt-3 mb-1.5">{children}</h4>,
                h3: ({ children }) => <h5 className="text-sm font-semibold mt-2 mb-1">{children}</h5>,
              }}
            >
              {msg.content}
            </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}

function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="my-3 rounded-xl overflow-hidden border border-white/10 bg-[#0b1020]">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{language}</span>
        <button
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
          }}
          className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{ margin: 0, background: "transparent", fontSize: "12.5px", padding: "14px 16px" }}
        wrapLongLines
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
