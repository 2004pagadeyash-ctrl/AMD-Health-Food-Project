const getGoalModifiers = (profileId) => {
  const goalProfiles = {
    general: {
      penalties: { sugar: 1, fat: 1, calories: 1 },
      bonuses: { fiber: 1.5, protein: 1.2 }
    },
    diabetes: {
      penalties: { sugar: 5, carbs: 2 },
      bonuses: { fiber: 2, protein: 1 }
    },
    weightLoss: {
      penalties: { calories: 0.5, fat: 2, sugar: 2 },
      bonuses: { protein: 1.5, fiber: 2 }
    },
    gym: {
      penalties: { sugar: 1.5, calories: 0 },
      bonuses: { protein: 5, calories: 0.2 }
    },
    highBP: {
      penalties: { fat: 3, sugar: 1, sodium: 0.1 },
      bonuses: { fiber: 2, protein: 1.2 }
    }
  };
  
  return goalProfiles[profileId] || goalProfiles.general;
};

const calculateHealthScore = (nutrition, profileId) => {
  const profile = getGoalModifiers(profileId);
  
  let score = 70; // Baseline
  
  // Penalties
  if (nutrition.sugar > 10) score -= (nutrition.sugar - 10) * profile.penalties.sugar;
  if (nutrition.fat > 15) score -= (nutrition.fat - 15) * profile.penalties.fat;
  if (nutrition.calories > 400 && profile.penalties.calories) score -= ((nutrition.calories - 400) / 10) * profile.penalties.calories;
  if (nutrition.sodium > 300 && profile.penalties.sodium) score -= (nutrition.sodium - 300) * profile.penalties.sodium;
  
  // Bonuses
  if (nutrition.protein > 10) score += (nutrition.protein - 10) * profile.bonuses.protein;
  if (nutrition.fiber > 3) score += (nutrition.fiber - 3) * profile.bonuses.fiber;
  
  return Math.max(0, Math.min(100, Math.round(score)));
};

const getCategory = (score) => {
  if (score >= 80) return 'Healthy';
  if (score >= 50) return 'Moderate';
  return 'Unhealthy';
};

const generateDecision = (score, nutrition, profileId) => {
  // Decision logic
  let decision = 'SKIP';
  let color = '#ef4444';
  let message = "High in processed ingredients/sugar for your profile.";

  if (score >= 80) {
    decision = 'EAT';
    color = '#10b981';
    message = "Great choice! This fits your goal perfectly.";
  } else if (score >= 50) {
    decision = 'LIMIT';
    color = '#f59e0b';
    message = "Enjoy occasionally, but watch your portions.";
  } else {
    // Specific skip reasons
    if (profileId === 'diabetes' && nutrition.sugar > 15) message = "High sugar content will cause glucose spikes.";
    if (profileId === 'gym' && nutrition.protein < 5) message = "Low protein density for your muscle building goal.";
    if (profileId === 'weightLoss' && nutrition.calories > 350) message = "Calorie dense meal; better to opt for something lighter.";
    if (profileId === 'highBP' && nutrition.sodium > 400) message = "High sodium content, adverse for blood pressure.";
  }

  // Generate warnings
  const warnings = [];
  if (nutrition.sugar > 15) warnings.push('High Sugar');
  if (nutrition.fat > 20) warnings.push('High Fat');
  if (nutrition.calories > 500) warnings.push('Calorie Dense');
  if (nutrition.sodium > 450) warnings.push('High Sodium');

  return { decision, color, message, warnings };
};

const analyzeFood = (foodData, profileId) => {
  const score = calculateHealthScore(foodData, profileId);
  const category = getCategory(score);
  const { decision, message, warnings } = generateDecision(score, foodData, profileId);

  return {
    nutrition: {
      calories: foodData.calories,
      protein: foodData.protein,
      fat: foodData.fat,
      carbs: foodData.carbs,
      sugar: foodData.sugar,
      fiber: foodData.fiber,
      sodium: foodData.sodium
    },
    score,
    category,
    warnings,
    recommendation: message,
    alternatives: foodData.alternatives || [],
    decision,
    reason: message
  };
};

module.exports = {
  analyzeFood
};
