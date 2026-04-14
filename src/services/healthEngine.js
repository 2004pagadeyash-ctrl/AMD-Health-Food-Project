import { goalProfiles } from '../data/nutritionDB';

export const calculateHealthScore = (nutrition, profileId) => {
  const profile = goalProfiles[profileId] || goalProfiles.general;
  
  // Start with base score or calculate based on density
  let score = 70; // Mid-point baseline
  
  // Penalties
  if (nutrition.sugar > 10) score -= (nutrition.sugar - 10) * profile.penalties.sugar;
  if (nutrition.fat > 15) score -= (nutrition.fat - 15) * profile.penalties.fat;
  if (nutrition.calories > 400) score -= ((nutrition.calories - 400) / 10) * profile.penalties.calories;
  
  // Bonuses
  if (nutrition.protein > 10) score += (nutrition.protein - 10) * profile.bonuses.protein;
  if (nutrition.fiber > 3) score += (nutrition.fiber - 3) * profile.bonuses.fiber;
  
  // Clamp score between 0 and 100
  return Math.max(0, Math.min(100, Math.round(score)));
};

export const getVerdict = (score, nutrition, profileId) => {
  if (score >= 80) return { status: 'EAT', color: '#10b981', message: "Great choice! This fits your goal perfectly." };
  if (score >= 50) return { status: 'LIMIT', color: '#f59e0b', message: "Enjoy occasionally, but watch your portions." };
  
  // Custom reason for Skip
  let reason = "High in processed ingredients/sugar for your profile.";
  if (profileId === 'diabetes' && nutrition.sugar > 15) reason = "High sugar content will cause glucose spikes.";
  if (profileId === 'gym' && nutrition.protein < 5) reason = "Low protein density for your muscle building goal.";
  if (profileId === 'weightLoss' && nutrition.calories > 350) reason = "Calorie dense meal; better to opt for something lighter.";
  
  return { status: 'SKIP', color: '#ef4444', message: reason };
};
