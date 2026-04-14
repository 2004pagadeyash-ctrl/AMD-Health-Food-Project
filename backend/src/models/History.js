const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  foodName: {
    type: String,
    required: true
  },
  healthProfile: {
    type: String,
    required: true
  },
  nutrition: {
    calories: Number,
    protein: Number,
    fat: Number,
    carbs: Number,
    sugar: Number,
    fiber: Number,
    sodium: Number
  },
  score: {
    type: Number,
    required: true
  },
  category: {
    type: String, // 'Healthy', 'Moderate', 'Unhealthy'
    required: true
  },
  warnings: [String],
  alternatives: [String],
  decision: {
    type: String, // 'EAT', 'LIMIT', 'SKIP'
    required: true
  },
  reason: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

const History = mongoose.model('History', historySchema);
module.exports = History;
