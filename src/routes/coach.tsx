import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Send, Bot, AlertCircle, RotateCcw } from "lucide-react";
import { PageHeader } from "@/components/coach/ui-kit";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useI18n } from "@/lib/i18n";
import { isBackendConnected } from "@/lib/api";
import { coachSuggestions } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/coach")({
  head: () => ({
    meta: [
      { title: "AI Coach — Coach AI" },
      { name: "description", content: "Chat with your fitness and nutrition assistant." },
      { property: "og:title", content: "AI Coach — Coach AI" },
      { property: "og:description", content: "Chat with your fitness and nutrition assistant." },
    ],
  }),
  component: Coach,
});

type Msg = { id: string; role: "user" | "assistant"; text: string; demo?: boolean; error?: boolean };

const DEMO_REPLY = "This is a demo placeholder, not AI advice. Once your Coach AI backend is connected, real responses will appear here.";

function Coach() {
  const { t } = useI18n();
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), [msgs, loading]);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || loading) return;
    setMsgs((m) => [...m, { id: crypto.randomUUID(), role: "user", text: q }]);
    setInput("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    if (isBackendConnected()) {
      setMsgs((m) => [...m, { id: crypto.randomUUID(), role: "assistant", text: "Chat endpoint isn't wired yet in src/lib/api.ts.", error: true }]);
    } else {
      setMsgs((m) => [...m, { id: crypto.randomUUID(), role: "assistant", text: DEMO_REPLY, demo: true }]);
    }
  };

  return (
    <div className="flex h-[calc(100vh-7rem)] flex-col lg:h-[calc(100vh-4rem)]">
      <PageHeader title={t("coach")} subtitle={isBackendConnected() ? "Connected" : "Preview mode — replies are labelled demo placeholders"}
        action={msgs.length > 0 && <Button variant="ghost" size="sm" onClick={() => setMsgs([])}><RotateCcw className="h-4 w-4" />New chat</Button>} />

      <div className="flex-1 overflow-y-auto rounded-2xl border border-border bg-card p-4 md:p-6">
        {msgs.length === 0 ? (
          <div className="mx-auto flex h-full max-w-xl flex-col items-center justify-center text-center animate-rise">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-lime shadow-glow"><Bot className="h-7 w-7 text-primary-foreground" /></div>
            <h2 className="mt-4 text-2xl font-semibold">Hi, I'm your Coach</h2>
            <p className="mt-2 text-sm text-muted-foreground">Ask about training, meals, recovery or your progress.</p>
            <div className="mt-6 grid w-full gap-2 sm:grid-cols-2">
              {coachSuggestions.map((s) => (
                <button key={s} onClick={() => send(s)} className="rounded-xl border border-border bg-muted px-4 py-3 text-start text-sm transition-colors hover:border-primary/50">{s}</button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-5">
            {msgs.map((m) => (
              <div key={m.id} className={cn("flex gap-3 animate-rise", m.role === "user" && "justify-end")}>
                {m.role === "assistant" && <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><Bot className="h-4 w-4" /></div>}
                <div className={cn("max-w-[80%] text-sm leading-relaxed", m.role === "user" ? "rounded-2xl rounded-ee-md bg-primary px-4 py-2.5 text-primary-foreground" : "pt-1")}>
                  {m.demo && <span className="mb-1.5 inline-block rounded-full border border-primary/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">Demo · not AI-generated</span>}
                  {m.error ? <p className="flex items-center gap-2 text-destructive"><AlertCircle className="h-4 w-4" />{m.text}</p> : <p>{m.text}</p>}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3"><div className="grid h-8 w-8 place-items-center rounded-lg bg-secondary text-primary"><Bot className="h-4 w-4" /></div>
                <div className="flex items-center gap-1 pt-2">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${i * 0.15}s` }} />)}</div>
              </div>
            )}
            <div ref={endRef} />
          </div>
        )}
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="mt-3 flex items-end gap-2 rounded-2xl border border-border bg-card p-2">
        <Textarea value={input} onChange={(e) => setInput(e.target.value)} rows={1} placeholder="Ask your coach…"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
          className="max-h-40 min-h-10 resize-none border-0 bg-transparent shadow-none focus-visible:ring-0" />
        <Button type="submit" size="icon" disabled={!input.trim() || loading} aria-label={t("send")}><Send className="h-4 w-4 rtl:-scale-x-100" /></Button>
      </form>
    </div>
  );
}
