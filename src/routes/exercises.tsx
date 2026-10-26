import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search, SearchX, Dumbbell } from "lucide-react";
import { PageHeader, EmptyState } from "@/components/coach/ui-kit";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useI18n } from "@/lib/i18n";
import { exercises, type Exercise, type Difficulty } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/exercises")({
  head: () => ({
    meta: [
      { title: "Exercise Library — Coach AI" },
      { name: "description", content: "Browse exercises by muscle group, equipment and difficulty with step-by-step instructions." },
      { property: "og:title", content: "Exercise Library — Coach AI" },
      { property: "og:description", content: "Browse exercises by muscle group, equipment and difficulty." },
    ],
  }),
  component: Exercises,
});

const categories = ["All", ...Array.from(new Set(exercises.map((e) => e.category)))];
const diffStyle: Record<Difficulty, string> = {
  Beginner: "bg-protein/15 text-protein",
  Intermediate: "bg-carbs/15 text-carbs",
  Advanced: "bg-destructive/15 text-destructive",
};

function Exercises() {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<Exercise | null>(null);
  const list = useMemo(
    () => exercises.filter((e) => (cat === "All" || e.category === cat) && `${e.name} ${e.muscle} ${e.equipment}`.toLowerCase().includes(q.toLowerCase())),
    [q, cat],
  );

  return (
    <div>
      <PageHeader title={t("exercises")} subtitle={`${exercises.length} exercises with instructions`} />
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative md:w-80">
          <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search")} className="ps-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={cn("rounded-full border px-3.5 py-1.5 text-sm transition-colors", c === cat ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground")}>{c}</button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <EmptyState icon={<SearchX className="h-8 w-8" />} title="No exercises found" text="Try another search or category." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((e) => (
            <button key={e.id} onClick={() => setOpen(e)} className="group rounded-2xl border border-border bg-card p-5 text-start transition-all hover:-translate-y-0.5 hover:border-primary/50 animate-rise">
              <div className="flex items-start justify-between gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary"><Dumbbell className="h-5 w-5" /></div>
                <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium", diffStyle[e.difficulty])}>{e.difficulty}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold group-hover:text-primary">{e.name}</h3>
              <p className="text-sm text-muted-foreground">{e.muscle}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{e.equipment}</span><span>{e.steps.length} steps</span>
              </div>
            </button>
          ))}
        </div>
      )}

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent>
          {open && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">{open.name}</DialogTitle>
                <DialogDescription>{open.muscle} · {open.equipment}</DialogDescription>
              </DialogHeader>
              <span className={cn("w-fit rounded-full px-2.5 py-0.5 text-xs font-medium", diffStyle[open.difficulty])}>{open.difficulty}</span>
              <ol className="space-y-2">
                {open.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 rounded-lg bg-muted p-3 text-sm">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">{i + 1}</span>{s}
                  </li>
                ))}
              </ol>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
