import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Camera, ImagePlus, Trash2, UtensilsCrossed, AlertTriangle, Check } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, Panel, Ring, MacroBar, EmptyState, DemoBadge } from "@/components/coach/ui-kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useI18n } from "@/lib/i18n";
import { isBackendConnected } from "@/lib/api";
import { demoMeals, demoTargets, type Meal, type MealType } from "@/lib/demo-data";

export const Route = createFileRoute("/nutrition")({
  head: () => ({
    meta: [
      { title: "Nutrition — Coach AI" },
      { name: "description", content: "Track calories and macros, log meals, and review meal photo estimates." },
      { property: "og:title", content: "Nutrition — Coach AI" },
      { property: "og:description", content: "Track calories and macros, log meals, and review meal photo estimates." },
    ],
  }),
  component: Nutrition,
});

const types: MealType[] = ["breakfast", "lunch", "dinner", "snack"];
const blank = { name: "", type: "lunch" as MealType, calories: "", protein: "", carbs: "", fat: "" };

function Nutrition() {
  const { t } = useI18n();
  const [meals, setMeals] = useState<Meal[]>(demoMeals);
  const [form, setForm] = useState(blank);
  const [photo, setPhoto] = useState<string | null>(null);
  const [review, setReview] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const tot = (k: "calories" | "protein" | "carbs" | "fat") => meals.reduce((a, m) => a + m[k], 0);

  const save = () => {
    if (!form.name || !form.calories) { toast.error("Add a meal name and calories."); return; }
    const now = new Date();
    setMeals((p) => [...p, { id: crypto.randomUUID(), name: form.name, type: form.type, time: `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`, calories: +form.calories, protein: +form.protein || 0, carbs: +form.carbs || 0, fat: +form.fat || 0 }]);
    setForm(blank); setPhoto(null); setReview(false);
    toast.success("Meal saved locally (preview mode).");
  };

  const onFile = (f?: File) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) { toast.error("Please choose an image file."); return; }
    setPhoto(URL.createObjectURL(f)); setReview(false);
  };

  const field = (k: keyof typeof blank, label: string) => (
    <div className="space-y-1.5"><Label className="text-xs">{label}</Label><Input type="number" min={0} inputMode="numeric" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} /></div>
  );

  return (
    <div>
      <PageHeader title={t("nutrition")} subtitle="Today · target 2,400 kcal" action={<DemoBadge />} />
      <div className="grid gap-6 lg:grid-cols-3">
        <Panel title="Daily totals">
          <div className="flex justify-center"><Ring value={tot("calories")} max={demoTargets.calories} size={160} stroke={14}>
            <div><p className="font-display text-3xl font-bold tabular-nums">{tot("calories")}</p><p className="text-xs text-muted-foreground">{Math.max(demoTargets.calories - tot("calories"), 0)} kcal left</p></div>
          </Ring></div>
          <div className="mt-6 space-y-3">
            <MacroBar label={t("protein")} value={tot("protein")} max={demoTargets.protein} colorClass="bg-protein" />
            <MacroBar label={t("carbs")} value={tot("carbs")} max={demoTargets.carbs} colorClass="bg-carbs" />
            <MacroBar label={t("fat")} value={tot("fat")} max={demoTargets.fat} colorClass="bg-fat" />
          </div>
        </Panel>

        <Panel title="Meals" className="lg:col-span-2">
          <Tabs defaultValue="breakfast">
            <TabsList className="flex-wrap">{types.map((ty) => <TabsTrigger key={ty} value={ty} className="capitalize">{ty === "snack" ? "Snacks" : ty}</TabsTrigger>)}</TabsList>
            {types.map((ty) => {
              const list = meals.filter((m) => m.type === ty);
              return (
                <TabsContent key={ty} value={ty} className="mt-4">
                  {list.length === 0 ? <EmptyState icon={<UtensilsCrossed className="h-7 w-7" />} title={`No ${ty} logged yet`} text="Use the form below to add one." /> : (
                    <ul className="space-y-2">{list.map((m) => (
                      <li key={m.id} className="flex items-center gap-3 rounded-xl bg-muted p-3">
                        <div className="min-w-0 flex-1"><p className="truncate font-medium">{m.name}</p><p className="text-xs text-muted-foreground">P {m.protein}g · C {m.carbs}g · F {m.fat}g · {m.time}</p></div>
                        <span className="font-semibold tabular-nums">{m.calories}</span>
                        <button aria-label="Remove meal" onClick={() => setMeals((p) => p.filter((x) => x.id !== m.id))} className="p-1.5 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                      </li>))}</ul>
                  )}
                </TabsContent>
              );
            })}
          </Tabs>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Meal photo">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
          {photo ? (
            <div className="space-y-3">
              <img src={photo} alt="Meal preview" className="aspect-video w-full rounded-xl object-cover" />
              <div className="flex gap-2">
                <Button onClick={() => setReview(true)}><Camera className="h-4 w-4" />Review estimate</Button>
                <Button variant="outline" onClick={() => { setPhoto(null); setReview(false); }}>Remove</Button>
              </div>
            </div>
          ) : (
            <button onClick={() => fileRef.current?.click()} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}
              className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground">
              <ImagePlus className="h-8 w-8" /><span className="text-sm font-medium">Upload or drop a meal photo</span><span className="text-xs">JPG, PNG, WEBP</span>
            </button>
          )}

          {review && (
            <div className="mt-4 rounded-xl border border-carbs/40 bg-carbs/10 p-4 animate-rise">
              <p className="flex items-center gap-2 text-sm font-semibold text-carbs"><AlertTriangle className="h-4 w-4" />Estimate review</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {isBackendConnected() ? "Values returned by your backend are estimates — please verify." : "No analysis has run: the backend is not connected. Enter or adjust the estimated values in the form, then confirm."}
              </p>
            </div>
          )}
        </Panel>

        <Panel title={t("logMeal")}>
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-2"><Label className="text-xs">Meal name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Salmon & quinoa" /></div>
              <div className="space-y-1.5"><Label className="text-xs">Category</Label>
                <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v as MealType })}>
                  <SelectTrigger className="capitalize"><SelectValue /></SelectTrigger>
                  <SelectContent>{types.map((ty) => <SelectItem key={ty} value={ty} className="capitalize">{ty}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {field("calories", review ? "Est. kcal" : "Calories")}{field("protein", review ? "Est. protein g" : "Protein g")}{field("carbs", review ? "Est. carbs g" : "Carbs g")}{field("fat", review ? "Est. fat g" : "Fat g")}
            </div>
            <Button onClick={save} className="w-full"><Check className="h-4 w-4" />{review ? "Confirm & save meal" : "Save meal"}</Button>
          </div>
        </Panel>
      </div>
    </div>
  );
}
