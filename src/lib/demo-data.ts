// Sample data for UI preview only. Not produced by any AI or backend.

export const demoUser = { name: "Omar", goal: "Lean muscle gain", weightKg: 78.4, targetKg: 75 };

export const demoTargets = { calories: 2400, protein: 160, carbs: 260, fat: 75 };

export type MealType = "breakfast" | "lunch" | "dinner" | "snack";
export type Meal = { id: string; name: string; type: MealType; time: string; calories: number; protein: number; carbs: number; fat: number };

export const demoMeals: Meal[] = [
  { id: "m1", name: "Greek yogurt, oats & berries", type: "breakfast", time: "08:10", calories: 420, protein: 32, carbs: 54, fat: 9 },
  { id: "m2", name: "Grilled chicken rice bowl", type: "lunch", time: "13:30", calories: 680, protein: 52, carbs: 78, fat: 16 },
  { id: "m3", name: "Almonds & banana", type: "snack", time: "16:45", calories: 260, protein: 7, carbs: 31, fat: 14 },
];

export const demoWeek = [
  { day: "Mon", calories: 2310, workout: 52 },
  { day: "Tue", calories: 2450, workout: 0 },
  { day: "Wed", calories: 2280, workout: 61 },
  { day: "Thu", calories: 2520, workout: 45 },
  { day: "Fri", calories: 2190, workout: 0 },
  { day: "Sat", calories: 2400, workout: 70 },
  { day: "Sun", calories: 1360, workout: 0 },
];

export const demoActivity = { steps: 7840, stepsGoal: 10000, activeMin: 48, burned: 520, waterL: 1.8 };

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";
export type Exercise = { id: string; name: string; muscle: string; category: string; equipment: string; difficulty: Difficulty; steps: string[] };

export const exercises: Exercise[] = [
  { id: "e1", name: "Barbell Back Squat", muscle: "Quads, Glutes", category: "Legs", equipment: "Barbell", difficulty: "Intermediate", steps: ["Bar on upper back, feet shoulder-width.", "Brace core and sit hips back and down.", "Descend until thighs are parallel.", "Drive through mid-foot to stand."] },
  { id: "e2", name: "Bench Press", muscle: "Chest, Triceps", category: "Chest", equipment: "Barbell", difficulty: "Intermediate", steps: ["Lie flat, eyes under bar.", "Grip slightly wider than shoulders.", "Lower bar to mid-chest with control.", "Press up until arms are straight."] },
  { id: "e3", name: "Push-up", muscle: "Chest, Shoulders", category: "Chest", equipment: "Bodyweight", difficulty: "Beginner", steps: ["Hands under shoulders, body straight.", "Lower chest toward floor.", "Push back to start."] },
  { id: "e4", name: "Pull-up", muscle: "Lats, Biceps", category: "Back", equipment: "Pull-up bar", difficulty: "Advanced", steps: ["Hang with overhand grip.", "Pull chest toward bar.", "Lower slowly to full hang."] },
  { id: "e5", name: "Dumbbell Row", muscle: "Lats, Rhomboids", category: "Back", equipment: "Dumbbell", difficulty: "Beginner", steps: ["Knee and hand on bench.", "Row dumbbell to hip.", "Lower with control."] },
  { id: "e6", name: "Romanian Deadlift", muscle: "Hamstrings, Glutes", category: "Legs", equipment: "Barbell", difficulty: "Intermediate", steps: ["Hold bar at hips, soft knees.", "Hinge hips back, bar close to legs.", "Stretch hamstrings, then drive hips forward."] },
  { id: "e7", name: "Overhead Press", muscle: "Shoulders, Triceps", category: "Shoulders", equipment: "Barbell", difficulty: "Intermediate", steps: ["Bar at collarbone, elbows forward.", "Press overhead, head through.", "Lower to collarbone."] },
  { id: "e8", name: "Lateral Raise", muscle: "Side delts", category: "Shoulders", equipment: "Dumbbell", difficulty: "Beginner", steps: ["Dumbbells at sides.", "Raise arms to shoulder height.", "Lower slowly."] },
  { id: "e9", name: "Plank", muscle: "Core", category: "Core", equipment: "Bodyweight", difficulty: "Beginner", steps: ["Forearms under shoulders.", "Hold a straight line from head to heels.", "Breathe steadily."] },
  { id: "e10", name: "Hanging Leg Raise", muscle: "Lower abs", category: "Core", equipment: "Pull-up bar", difficulty: "Advanced", steps: ["Hang from bar.", "Raise legs to hip height or higher.", "Lower without swinging."] },
  { id: "e11", name: "Walking Lunge", muscle: "Quads, Glutes", category: "Legs", equipment: "Dumbbell", difficulty: "Beginner", steps: ["Step forward into lunge.", "Back knee nearly touches floor.", "Drive up and step through."] },
  { id: "e12", name: "Bicep Curl", muscle: "Biceps", category: "Arms", equipment: "Dumbbell", difficulty: "Beginner", steps: ["Elbows tucked at sides.", "Curl weights to shoulders.", "Lower under control."] },
];

export const weeklyPlan = [
  { day: "Mon", focus: "Upper Push", items: ["Bench Press 4×8", "Overhead Press 3×10", "Push-up 3×AMRAP"], duration: 55 },
  { day: "Tue", focus: "Rest / Walk", items: ["30 min easy walk"], duration: 30 },
  { day: "Wed", focus: "Lower Body", items: ["Back Squat 5×5", "Romanian Deadlift 3×10", "Walking Lunge 3×12"], duration: 60 },
  { day: "Thu", focus: "Upper Pull", items: ["Pull-up 4×6", "Dumbbell Row 3×10", "Bicep Curl 3×12"], duration: 50 },
  { day: "Fri", focus: "Rest", items: ["Mobility 15 min"], duration: 15 },
  { day: "Sat", focus: "Full Body", items: ["Squat 3×8", "Bench 3×8", "Plank 3×45s"], duration: 65 },
  { day: "Sun", focus: "Rest", items: ["Recovery"], duration: 0 },
];

export const demoWeights = [
  { date: "Aug 3", kg: 81.2 }, { date: "Aug 17", kg: 80.6 }, { date: "Aug 31", kg: 80.1 },
  { date: "Sep 14", kg: 79.7 }, { date: "Sep 28", kg: 79.3 }, { date: "Oct 12", kg: 78.9 }, { date: "Oct 26", kg: 78.4 },
];

export const coachSuggestions = [
  "How much protein should I eat per day?",
  "Build me a 3-day beginner routine",
  "What should I eat before a workout?",
  "How do I break a weight-loss plateau?",
];
