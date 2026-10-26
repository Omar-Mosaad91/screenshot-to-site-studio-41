import { createFileRoute, Link } from "@tanstack/react-router";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { Apple, Dumbbell, Flame, Footprints, MessageCircle, Timer, Droplets, ArrowRight } from "lucide-react";
import { Panel, Ring, MacroBar, DemoBadge } from "@/components/coach/ui-kit";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { demoUser, demoTargets, demoMeals, demoWeek, demoActivity, weeklyPlan } from "@/lib/demo-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Coach AI" },
      { name: "description", content: "Your daily calories, macros, workouts and progress at a glance." },
      { property: "og:title", content: "Dashboard — Coach AI" },
      { property: "og:description", content: "Your daily calories, macros, workouts and progress at a glance." },
    ],
  }),
  component: Dashboard,
});

const sum = (k: "calories" | "protein" | "carbs" | "fat") => demoMeals.reduce((a, m) => a + m[k], 0);

function Dashboard() {
  const { t } = useI18n();
  const eaten = sum("calories");
  const today = weeklyPlan[0]!;
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-border bg-hero p-6 md:p-8 animate-rise">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <DemoBadge />
            <h1 className="mt-3 text-3xl font-semibold md:text-4xl">{t("welcome")}, {demoUser.name} 👋</h1>
            <p className="mt-2 max-w-md text-muted-foreground">You're {Math.round(((demoTargets.calories - eaten) / 10)) * 10} kcal from today's target. Upper push day is on deck.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild><Link to="/nutrition"><Apple className="h-4 w-4" />{t("logMeal")}</Link></Button>
            <Button asChild variant="secondary"><Link to="/workouts"><Dumbbell className="h-4 w-4" />{t("viewWorkout")}</Link></Button>
            <Button asChild variant="outline"><Link to="/coach"><MessageCircle className="h-4 w-4" />{t("askCoach")}</Link></Button>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title={t("calories")}>
          <div className="flex items-center gap-6">
            <Ring value={eaten} max={demoTargets.calories} size={136} stroke={12}>
              <div><p className="font-display text-2xl font-bold tabular-nums">{eaten}</p><p className="text-xs text-muted-foreground">of {demoTargets.calories} kcal</p></div>
            </Ring>
            <div className="flex-1 space-y-3">
              <MacroBar label={t("protein")} value={sum("protein")} max={demoTargets.protein} colorClass="bg-protein" />
              <MacroBar label={t("carbs")} value={sum("carbs")} max={demoTargets.carbs} colorClass="bg-carbs" />
              <MacroBar label={t("fat")} value={sum("fat")} max={demoTargets.fat} colorClass="bg-fat" />
            </div>
          </div>
        </Panel>

        <Panel title={t("todayWorkout")} action={<span className="text-xs text-muted-foreground">{today.duration} min</span>}>
          <p className="font-display text-xl font-semibold text-primary">{today.focus}</p>
          <ul className="mt-3 space-y-2">
            {today.items.map((i) => (
              <li key={i} className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm"><Dumbbell className="h-4 w-4 text-muted-foreground" />{i}</li>
            ))}
          </ul>
          <Link to="/workouts" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Open plan <ArrowRight className="h-4 w-4 rtl:rotate-180" /></Link>
        </Panel>

        <Panel title={t("activity")}>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Footprints, label: "Steps", value: demoActivity.steps.toLocaleString(), sub: `/ ${demoActivity.stepsGoal.toLocaleString()}` },
              { icon: Timer, label: "Active", value: `${demoActivity.activeMin}`, sub: "min" },
              { icon: Flame, label: "Burned", value: `${demoActivity.burned}`, sub: "kcal" },
              { icon: Droplets, label: "Water", value: `${demoActivity.waterL}`, sub: "L" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-muted p-3">
                <s.icon className="h-4 w-4 text-primary" />
                <p className="mt-2 font-display text-lg font-semibold tabular-nums">{s.value} <span className="text-xs font-normal text-muted-foreground">{s.sub}</span></p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Panel title={t("weekly")} className="lg:col-span-3">
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={demoWeek}>
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: "var(--muted)" }} contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Bar isAnimationActive={false} dataKey="calories" fill="var(--primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title={t("recentMeals")} className="lg:col-span-2" action={<Link to="/nutrition" className="text-xs text-primary">See all</Link>}>
          <ul className="divide-y divide-border">
            {demoMeals.map((m) => (
              <li key={m.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0"><p className="truncate text-sm font-medium">{m.name}</p><p className="text-xs capitalize text-muted-foreground">{m.type} · {m.time}</p></div>
                <span className="shrink-0 text-sm font-semibold tabular-nums">{m.calories} kcal</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}
