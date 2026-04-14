import * as mobilenet from '@tensorflow-models/mobilenet';
import '@tensorflow/tfjs';
import { nutritionDB } from '../data/nutritionDB';

let model = null;

export const loadModel = async () => {
  if (model) return model;
  console.log("Loading MobileNet...");
  model = await mobilenet.load({
      version: 1,
      alpha: 1.0
  });
  console.log("MobileNet Loaded.");
  return model;
};

export const classifyFood = async (imageElement) => {
  if (!model) await loadModel();
  
  const predictions = await model.classify(imageElement);
  console.log("Predictions:", predictions);

  // Map MobileNet labels to our nutritionDB
  // MobileNet labels are often specific (e.g., 'cheeseburger'), 
  // so we check if any keyword from our DB exists in the label.
  const topPrediction = predictions[0];
  const label = topPrediction.className.toLowerCase();

  for (const key in nutritionDB) {
    if (label.includes(key)) {
      return {
        ...nutritionDB[key],
        confidence: topPrediction.probability
      };
    }
  }

  // Fallback map for common things MobileNet finds that aren't exact keys
  if (label.includes('pizza')) return { ...nutritionDB.pizza, confidence: topPrediction.probability };
  if (label.includes('burger') || label.includes('sandwich')) return { ...nutritionDB.burger, confidence: topPrediction.probability };
  if (label.includes('apple')) return { ...nutritionDB.apple, confidence: topPrediction.probability };
  if (label.includes('rice')) return { ...nutritionDB.rice, confidence: topPrediction.probability };
  if (label.includes('cup') || label.includes('pop bottle')) return { ...nutritionDB['cold drink'], confidence: topPrediction.probability };

  return {
    ...nutritionDB.default,
    name: topPrediction.className,
    confidence: topPrediction.probability
  };
};
