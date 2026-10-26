import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";

const dict = {
  dashboard: ["Dashboard", "لوحة التحكم"],
  workouts: ["Workout Plans", "خطط التمارين"],
  exercises: ["Exercise Library", "مكتبة التمارين"],
  nutrition: ["Nutrition", "التغذية"],
  coach: ["AI Coach", "المدرب الذكي"],
  progress: ["Progress Tracking", "تتبع التقدم"],
  settings: ["Profile & Settings", "الملف والإعدادات"],
  welcome: ["Welcome back", "مرحباً بعودتك"],
  calories: ["Calories", "السعرات"],
  protein: ["Protein", "بروتين"],
  carbs: ["Carbs", "كربوهيدرات"],
  fat: ["Fat", "دهون"],
  todayWorkout: ["Today's workout", "تمرين اليوم"],
  activity: ["Daily activity", "نشاط اليوم"],
  recentMeals: ["Recent meals", "الوجبات الأخيرة"],
  weekly: ["Weekly progress", "التقدم الأسبوعي"],
  logMeal: ["Log a meal", "سجّل وجبة"],
  viewWorkout: ["View workout", "عرض التمرين"],
  askCoach: ["Ask the coach", "اسأل المدرب"],
  demo: ["Demo data", "بيانات تجريبية"],
  search: ["Search exercises…", "ابحث عن تمرين…"],
  send: ["Send", "إرسال"],
  save: ["Save", "حفظ"],
  language: ["Language", "اللغة"],
} as const;

export type DictKey = keyof typeof dict;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string }>({
  lang: "en",
  setLang: () => {},
  t: (k) => dict[k][0],
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    const saved = localStorage.getItem("coach-lang");
    if (saved === "ar" || saved === "en") setLang(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("coach-lang", lang);
  }, [lang]);
  const t = (k: DictKey) => dict[k][lang === "ar" ? 1 : 0];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
