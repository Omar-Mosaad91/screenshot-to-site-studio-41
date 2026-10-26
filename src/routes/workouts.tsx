import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Clock, Sparkles as _unused, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, Panel, DemoBadge } from "@/components/coach/ui-kit";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { useI18n } from "@/lib/i18n";
import { isBackendConnected } from "@/lib/api";
import { weeklyPlan } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

void _unused;

export const Route = createFileRoute("/workouts")({
  head: () => ({
    meta: [
      { title: "Workout Plans — Coach AI" },
      { name: "description", content: "Your weekly training schedule and a plan generator tailored to your goals." },
      { property: "og:title", content: "Workout Plans — Coach AI" },
      { property: "og:description", content: "Your weekly training schedule and a plan generator tailored to your goals." },
    ],
  }),
  component: Workouts,
});

const equipmentOptions = ["Bodyweight", "Dumbbells", "Barbell", "Machines", "Resistance bands", "Pull-up bar"];

function Workouts() {
  const { t } = useI18n();
  const [selected, setSelected] = useState(0);
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const [equipment, setEquipment] = useState<string[]>(["Dumbbells"]);
  const [days, setDays] = useState([4]);
  const [submitting, setSubmitting] = useState(false);
  const day = weeklyPlan[selected];
  const totalMin = weeklyPlan.reduce((a, d) => a + d.duration, 0);

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal || !level || equipment.length === 0) return toast.error("Please complete goal, level and equipment.");
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    if (!isBackendConnected()) toast.info("Backend not connected yet — your preferences are ready to send once it is.");
  };

  return (
    <div>
      <PageHeader title={t("workouts")} subtitle="Strength-focused 4-day split · Week 6 of 12" action={<DemoBadge />} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[{ l: "Training days", v: weeklyPlan.filter((d) => d.duration > 30).length }, { l: "Weekly volume", v: `${totalMin} min` }, { l: "Completed", v: "2 / 4" }].map((s) => (
          <Panel key={s.l}><p className="text-sm text-muted-foreground">{s.l}</p><p className="mt-1 font-display text-2xl font-semibold">{s.v}</p></Panel>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Panel title="Weekly schedule" className="lg:col-span-3" action={<CalendarDays className="h-4 w-4 text-muted-foreground" />}>
          <div className="grid grid-cols-7 gap-2">
            {weeklyPlan.map((d, i) => (
              <button key={d.day} onClick={() => setSelected(i)}
                className={cn("rounded-xl border p-2 text-center transition-all", i === selected ? "border-primary bg-primary text-primary-foreground shadow-glow" : "border-border bg-muted hover:border-primary/50")}>
                <p className="text-xs opacity-80">{d.day}</p>
                <p className="mt-1 h-1.5 w-1.5 mx-auto rounded-full bg-current" style={{ opacity: d.duration > 30 ? 1 : 0.25 }} />
              </button>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-muted p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">{day.focus}</h3>
              <span className="flex items-center gap-1 text-sm text-muted-foreground"><Clock className="h-4 w-4" />{day.duration} min</span>
            </div>
            <ul className="mt-3 space-y-2">
              {day.items.map((it, idx) => (
                <li key={it} className="flex items-center gap-3 rounded-lg bg-card px-3 py-2.5 text-sm">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-secondary text-xs text-primary">{idx + 1}</span>{it}
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        <Panel title="Generate a new plan" className="lg:col-span-2">
          <form onSubmit={generate} className="space-y-4">
            <div className="space-y-2">
              <Label>Fitness goal</Label>
              <Select value={goal} onValueChange={setGoal}>
                <SelectTrigger><SelectValue placeholder="Choose a goal" /></SelectTrigger>
                <SelectContent>{["Lose fat", "Build muscle", "Get stronger", "Improve endurance", "General fitness"].map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Experience level</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger><SelectValue placeholder="Choose level" /></SelectTrigger>
                <SelectContent>{["Beginner", "Intermediate", "Advanced"].map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Available equipment</Label>
              <div className="grid grid-cols-2 gap-2">
                {equipmentOptions.map((eq) => (
                  <label key={eq} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm">
                    <Checkbox checked={equipment.includes(eq)} onCheckedChange={(c) => setEquipment((p) => (c ? [...p, eq] : p.filter((x) => x !== eq)))} />{eq}
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <Label>Training days per week: <span className="text-primary">{days[0]}</span></Label>
              <Slider min={2} max={6} step={1} value={days} onValueChange={setDays} />
            </div>
            <Button type="submit" className="w-full" disabled={submitting}><Wand2 className="h-4 w-4" />{submitting ? "Preparing…" : "Generate plan"}</Button>
            {!isBackendConnected() && <p className="text-xs text-muted-foreground">Plan generation needs your backend. Nothing will be generated in preview mode.</p>}
          </form>
        </Panel>
      </div>
    </div>
  );
}
