import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Plus, TrendingDown, Flame, Target } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, Panel, DemoBadge, Ring } from "@/components/coach/ui-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useI18n } from "@/lib/i18n";
import { demoWeights, demoUser } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "Progress Tracking — Coach AI" },
      { name: "description", content: "Weight trends, workout consistency and nutrition adherence over time." },
      { property: "og:title", content: "Progress Tracking — Coach AI" },
      { property: "og:description", content: "Weight trends, workout consistency and nutrition adherence over time." },
    ],
  }),
  component: Progress,
});

const consistency = Array.from({ length: 28 }, (_, i) => [0, 2, 3, 5].includes(i % 7) && i !== 9 && i !== 26);

function Progress() {
  const { t } = useI18n();
  const [data, setData] = useState(demoWeights);
  const [kg, setKg] = useState("");
  const [range, setRange] = useState<"1M" | "3M">("3M");
  const shown = range === "1M" ? data.slice(-3) : data;
  const change = (data[data.length - 1]!.kg - data[0]!.kg).toFixed(1);

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    const v = parseFloat(kg);
    if (!v || v < 30 || v > 300) { toast.error("Enter a weight between 30 and 300 kg."); return; }
    setData((d) => [...d, { date: new Date().toLocaleDateString("en", { month: "short", day: "numeric" }), kg: v }]);
    setKg("");
    toast.success("Weight added (preview only).");
  };

  return (
    <div>
      <PageHeader title={t("progress")} subtitle={`Goal: ${demoUser.targetKg} kg`} action={<DemoBadge />} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        {[{ i: TrendingDown, l: "Change", v: `${change} kg` }, { i: Flame, l: "Workout streak", v: "9 days" }, { i: Target, l: "To goal", v: `${(data[data.length - 1]!.kg - demoUser.targetKg).toFixed(1)} kg` }].map((s) => (
          <Panel key={s.l}><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-secondary text-primary"><s.i className="h-5 w-5" /></div><div><p className="text-sm text-muted-foreground">{s.l}</p><p className="font-display text-xl font-semibold">{s.v}</p></div></div></Panel>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Weight" className="lg:col-span-2" action={
          <div className="flex rounded-lg bg-muted p-0.5 text-xs">{(["1M", "3M"] as const).map((r) => <button key={r} onClick={() => setRange(r)} className={cn("rounded-md px-3 py-1", r === range && "bg-card text-primary")}>{r}</button>)}</div>}>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={shown}>
                <defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} /><stop offset="100%" stopColor="var(--primary)" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={["dataMin - 1", "dataMax + 1"]} stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} width={36} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Area isAnimationActive={false} type="monotone" dataKey="kg" stroke="var(--primary)" strokeWidth={2.5} fill="url(#w)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="Log weight">
          <form onSubmit={add} className="space-y-3">
            <Label htmlFor="kg">Weight (kg)</Label>
            <Input id="kg" type="number" step="0.1" value={kg} onChange={(e) => setKg(e.target.value)} placeholder="78.2" />
            <Button type="submit" className="w-full"><Plus className="h-4 w-4" />Add entry</Button>
          </form>
          <ul className="mt-4 space-y-1 text-sm">
            {[...data].reverse().slice(0, 4).map((d, i) => <li key={i} className="flex justify-between rounded-lg px-2 py-1.5 odd:bg-muted"><span className="text-muted-foreground">{d.date}</span><span className="tabular-nums">{d.kg} kg</span></li>)}
          </ul>
        </Panel>

        <Panel title="Workout consistency · 4 weeks" className="lg:col-span-2">
          <div className="grid grid-cols-7 gap-2">
            {consistency.map((done, i) => <div key={i} className={cn("aspect-square rounded-md", done ? "bg-primary" : "bg-muted")} title={done ? "Trained" : "Rest"} />)}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{consistency.filter(Boolean).length} of 16 planned sessions completed</p>
        </Panel>

        <Panel title="Nutrition adherence">
          <div className="flex justify-around">
            {[{ l: "Calories", v: 86, c: "var(--primary)" }, { l: "Protein", v: 74, c: "var(--protein)" }].map((a) => (
              <div key={a.l} className="text-center"><Ring value={a.v} max={100} size={96} stroke={9} color={a.c}><span className="font-display text-lg font-bold">{a.v}%</span></Ring><p className="mt-2 text-xs text-muted-foreground">{a.l}</p></div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">Days within ±10% of target, last 30 days</p>
        </Panel>
      </div>
    </div>
  );
}
