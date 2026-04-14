export const nutritionDB = {
  pizza: {
    name: "Pizza",
    calories: 285,
    protein: 12,
    fat: 10,
    carbs: 36,
    sugar: 3.8,
    fiber: 2.3,
    impact: "High in refined carbs and saturated fats. Best enjoyed in moderation.",
    alternatives: ["Veggie Wrap", "Quinoa Bowl", "Cauliflower Crust Pizza"],
    baseScore: 40
  },
  burger: {
    name: "Burger",
    calories: 450,
    protein: 20,
    fat: 25,
    carbs: 33,
    sugar: 6,
    fiber: 2,
    impact: "Calorie dense with high fat content. Often high in sodium.",
    alternatives: ["Grilled Chicken Sandwich", "Black Bean Burger", "Lettuce Wrapped Burger"],
    baseScore: 35
  },
  salad: {
    name: "Salad",
    calories: 120,
    protein: 4,
    fat: 7,
    carbs: 10,
    sugar: 4,
    fiber: 3.5,
    impact: "Excellent source of micronutrients and fiber. Low calorie density.",
    alternatives: ["Steamed Vegetables", "Fruit Bowl"],
    baseScore: 90
  },
  sandwich: {
    name: "Sandwich",
    calories: 320,
    protein: 15,
    fat: 8,
    carbs: 45,
    sugar: 5,
    fiber: 4,
    impact: "Balanced meal if using whole grain bread and lean protein.",
    alternatives: ["Open-faced Rye Toast", "Salad Bowl"],
    baseScore: 70
  },
  "cold drink": {
    name: "Cold Drink",
    calories: 140,
    protein: 0,
    fat: 0,
    carbs: 39,
    sugar: 39,
    fiber: 0,
    impact: "Extremely high in liquid sugar. Causes rapid insulin spikes.",
    alternatives: ["Sparkling Water", "Iced Green Tea", "Lemon Water"],
    baseScore: 10
  },
  apple: {
    name: "Apple",
    calories: 95,
    protein: 0.5,
    fat: 0.3,
    carbs: 25,
    sugar: 19,
    fiber: 4.5,
    impact: "Natural source of vitamins and fiber. Great for digestion.",
    alternatives: ["Pear", "Berries"],
    baseScore: 95
  },
  dosa: {
    name: "Dosa",
    calories: 168,
    protein: 4,
    fat: 4,
    carbs: 29,
    sugar: 0.5,
    fiber: 1,
    impact: "Fermented food, good for gut health, but can be carb-heavy.",
    alternatives: ["Moong Dal Chilla", "Oats Dosa"],
    baseScore: 75
  },
  rice: {
    name: "Rice",
    calories: 205,
    protein: 4,
    fat: 0.4,
    carbs: 45,
    sugar: 0.1,
    fiber: 0.6,
    impact: "Pure energy source, but high glycemic index if white rice.",
    alternatives: ["Brown Rice", "Quinoa", "Cauliflower Rice"],
    baseScore: 65
  },
   default: {
    name: "Unknown Food",
    calories: 0,
    protein: 0,
    fat: 0,
    carbs: 0,
    sugar: 0,
    fiber: 0,
    impact: "Could not identify detailed nutrition. Please try a clearer photo.",
    alternatives: ["Mixed Greens"],
    baseScore: 50
  }
};

export const goalProfiles = {
  general: {
    id: "general",
    label: "General Health",
    description: "Maintaining a balanced lifestyle",
    penalties: { sugar: 1, fat: 1, calories: 1 },
    bonuses: { fiber: 1.5, protein: 1.2 }
  },
  diabetes: {
    id: "diabetes",
    label: "Diabetes",
    description: "Low sugar & low glycemic focus",
    penalties: { sugar: 5, carbs: 2 },
    bonuses: { fiber: 2, protein: 1 }
  },
  weightLoss: {
    id: "weightLoss",
    label: "Weight Loss",
    description: "Calorie deficit & satiety focus",
    penalties: { calories: 0.5, fat: 2, sugar: 2 },
    bonuses: { protein: 1.5, fiber: 2 }
  },
  gym: {
    id: "gym",
    label: "Gym / Muscle Gain",
    description: "High protein & recovery focus",
    penalties: { sugar: 1.5 },
    bonuses: { protein: 5, calories: 0.2 }
  },
  highBP: {
    id: "highBP",
    label: "High Blood Pressure",
    description: "Heart healthy & low sodium",
    penalties: { fat: 3, sugar: 1 },
    bonuses: { fiber: 2, protein: 1.2 }
  }
};
