const foods = require('../data/foods');
const { analyzeFood } = require('../services/healthEngine');

// @desc    Analyze a food item against a health profile
// @route   POST /api/analyze
// @access  Public (can be used without login for demo)
const handleAnalysis = (req, res, next) => {
  try {
    const { foodName, healthProfile } = req.body;

    if (!foodName || !healthProfile) {
      res.status(400);
      throw new Error('Please provide foodName and healthProfile');
    }

    const lowerCaseFood = foodName.toLowerCase();
    
    // Find food in local dataset, or fallback if unknown
    let foodData = null;
    
    for (const key in foods) {
      if (lowerCaseFood.includes(key)) {
        foodData = foods[key];
        break;
      }
    }

    if (!foodData) {
      // Fallback data if food is totally unknown
      foodData = {
        name: foodName,
        calories: 0, protein: 0, fat: 0, carbs: 0, sugar: 0, fiber: 0, sodium: 0,
        alternatives: ["Mixed Greens"]
      };
    }

    // Pass data through engine
    const analysisResult = analyzeFood(foodData, healthProfile);

    res.status(200).json({
      foodName: foodData.name,
      healthProfile,
      ...analysisResult
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  handleAnalysis
};
