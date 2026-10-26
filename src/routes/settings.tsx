import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, Panel } from "@/components/coach/ui-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n } from "@/lib/i18n";
import { API_BASE_URL } from "@/lib/api";
import { demoUser, demoTargets } from "@/lib/demo-data";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Profile & Settings — Coach AI" },
      { name: "description", content: "Set your fitness goals, targets and app preferences." },
      { property: "og:title", content: "Profile & Settings — Coach AI" },
      { property: "og:description", content: "Set your fitness goals, targets and app preferences." },
    ],
  }),
  component: Settings,
});

function Settings() {
  const { t, lang, setLang } = useI18n();
  const [p, setP] = useState({ name: demoUser.name, goal: "Build muscle", target: String(demoUser.targetKg), calories: String(demoTargets.calories), protein: String(demoTargets.protein), units: "metric", reminders: true });

  return (
    <div>
      <PageHeader title={t("settings")} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Profile & goals">
          <form onSubmit={(e) => { e.preventDefault(); toast.success("Saved in this session only (preview mode)."); }} className="space-y-4">
            <div className="space-y-1.5"><Label>Name</Label><Input value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} /></div>
            <div className="space-y-1.5"><Label>Primary goal</Label>
              <Select value={p.goal} onValueChange={(v) => setP({ ...p, goal: v })}><SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{["Lose fat", "Build muscle", "Get stronger", "Improve endurance", "General fitness"].map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent></Select>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5"><Label className="text-xs">Target kg</Label><Input type="number" value={p.target} onChange={(e) => setP({ ...p, target: e.target.value })} /></div>
              <div className="space-y-1.5"><Label className="text-xs">Daily kcal</Label><Input type="number" value={p.calories} onChange={(e) => setP({ ...p, calories: e.target.value })} /></div>
              <div className="space-y-1.5"><Label className="text-xs">Protein g</Label><Input type="number" value={p.protein} onChange={(e) => setP({ ...p, protein: e.target.value })} /></div>
            </div>
            <Button type="submit">{t("save")}</Button>
          </form>
        </Panel>

        <div className="space-y-6">
          <Panel title="Preferences">
            <div className="space-y-4">
              <div className="flex items-center justify-between"><Label>{t("language")}</Label>
                <Select value={lang} onValueChange={(v) => setLang(v as "en" | "ar")}><SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="ar">العربية</SelectItem></SelectContent></Select>
              </div>
              <div className="flex items-center justify-between"><Label>Units</Label>
                <Select value={p.units} onValueChange={(v) => setP({ ...p, units: v })}><SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="metric">Metric (kg)</SelectItem><SelectItem value="imperial">Imperial (lb)</SelectItem></SelectContent></Select>
              </div>
              <div className="flex items-center justify-between"><Label>Workout reminders</Label><Switch checked={p.reminders} onCheckedChange={(v) => setP({ ...p, reminders: v })} /></div>
            </div>
          </Panel>
          <Panel title="Backend connection">
            <div className="flex gap-3 text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-muted-foreground">{API_BASE_URL ? <>Using <code className="text-foreground">{API_BASE_URL}</code></> : <>Not connected. Set <code className="text-foreground">VITE_API_BASE_URL</code> to your FastAPI URL. Sign-in is not available in preview mode.</>}</p>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
