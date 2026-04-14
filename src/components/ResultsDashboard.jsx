import React, { useState, useEffect } from 'react';
import { historyAPI } from '../services/api';
import { Activity, Droplets, Zap, Info, ArrowRight, Bookmark, BookmarkCheck, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ResultsDashboard = ({ food, goalId, isLoggedIn, onAuthRequired }) => {
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  // Reset save state when food changes
  useEffect(() => {
    setIsSaved(false);
  }, [food]);

  const handleSave = async () => {
    if (!isLoggedIn) {
      onAuthRequired();
      return;
    }
    
    setSaving(true);
    try {
      await historyAPI.saveHistory({
        foodName: food.name,
        healthProfile: goalId,
        nutrition: {
          calories: food.calories,
          protein: food.protein,
          fat: food.fat,
          carbs: food.carbs,
          sugar: food.sugar,
          fiber: food.fiber
        },
        score: food.score || 70, // use score from food object (API or local)
        category: getCategory(food.score || 70),
        warnings: food.warnings || [],
        alternatives: food.alternatives || [],
        decision: food.status || 'LIMIT', // status/decision
        reason: food.message || food.impact
      });
      setIsSaved(true);
    } catch (err) {
      console.error('Failed to save to history', err);
    } finally {
      setSaving(false);
    }
  };

  if (!food) return null;

  // Sync field names (API vs Local)
  const score = food.score || 70;
  const status = food.status || food.decision || 'LIMIT';
  const color = food.color || '#f59e0b';
  const message = food.message || food.recommendation || food.impact;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="dashboard-grid"
    >
      {/* Verdict & Score Card */}
      <div className="card verdict-card" style={{ gridArea: 'verdict', borderColor: color }}>
        <div className="score-ring-container">
          <div className="score-ring" style={{'--score': score, '--color': color}}>
             <span className="score-value">{score}</span>
             <span className="score-label">Health Score</span>
          </div>
        </div>
        <div className="verdict-content">
          <div className="verdict-header">
            <div className="verdict-badge" style={{ backgroundColor: color }}>
              {status}
            </div>
            <button 
              className={`save-btn ${isSaved ? 'saved' : ''} ${!isLoggedIn ? 'guest' : ''}`}
              onClick={handleSave}
              disabled={isSaved || saving}
            >
              {isSaved ? <BookmarkCheck size={18} /> : (isLoggedIn ? <Bookmark size={18} /> : <LogIn size={18} />)}
              <span>{isSaved ? 'Saved' : (isLoggedIn ? 'Save' : 'Sign in to Save')}</span>
            </button>
          </div>
          <p className="verdict-message">{message}</p>
        </div>
      </div>

      {/* Nutrition Card */}
      <div className="card nutrition-card" style={{ gridArea: 'nutrition' }}>
        <h3 className="card-title"><Activity size={18} /> Nutritional Facts</h3>
        <div className="nutrition-grid">
           <NutritionItem label="Calories" value={food.calories} unit="kcal" max={800} color="#3b82f6" />
           <NutritionItem label="Protein" value={food.protein} unit="g" max={50} color="#10b981" />
           <NutritionItem label="Carbs" value={food.carbs} unit="g" max={100} color="#f59e0b" />
           <NutritionItem label="Fat" value={food.fat} unit="g" max={40} color="#ef4444" />
        </div>
        <div className="mini-stats">
          <div className="mini-stat"><Droplets size={14} /> Sugar: <b>{food.sugar}g</b></div>
          <div className="mini-stat"><Zap size={14} /> Fiber: <b>{food.fiber}g</b></div>
        </div>
      </div>

      {/* AI Insights & Warnings */}
      <div className="card insights-card" style={{ gridArea: 'insights' }}>
        <h3 className="card-title"><Info size={18} /> NutriScan Insight</h3>
        <p className="impact-text">{food.impact || food.reason}</p>
        
        {food.warnings && food.warnings.length > 0 && (
          <div className="warning-pills">
            {food.warnings.map((w, i) => (
              <span key={i} className="warning-pill">{w}</span>
            ))}
          </div>
        )}

        <div className="confidence">Detected: <b>{food.name}</b> {food.confidence && `(${Math.round(food.confidence * 100)}% accuracy)`}</div>
      </div>

      {/* Alternatives */}
      <div className="card alternatives-card" style={{ gridArea: 'alternatives' }}>
        <h3 className="card-title">Better Alternatives</h3>
        <div className="alt-list">
          {food.alternatives && food.alternatives.map((alt, i) => (
            <div key={i} className="alt-item">
              <div className="alt-dot" />
              <span>{alt}</span>
              <ArrowRight size={14} className="alt-arrow" />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .dashboard-grid {
          display: grid;
          grid-template-areas: 
            "verdict nutrition"
            "insights alternatives";
          grid-template-columns: 1fr 1.2fr;
          gap: 1.5rem;
          margin-top: 2rem;
        }

        @media (max-width: 900px) {
          .dashboard-grid {
            grid-template-areas: 
              "verdict"
              "nutrition"
              "insights"
              "alternatives";
            grid-template-columns: 1fr;
          }
        }

        .card {
          display: flex;
          flex-direction: column;
          border-left: 4px solid transparent;
        }

        .card-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          color: var(--secondary);
        }

        .verdict-card {
          flex-direction: row;
          align-items: center;
          gap: 2rem;
          background: white;
        }

        .score-ring-container {
          position: relative;
          width: 120px;
          height: 120px;
        }

        .score-ring {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: radial-gradient(closest-side, white 85%, transparent 86% 100%),
            conic-gradient(var(--color) calc(var(--score) * 1%), var(--border) 0);
          box-shadow: inset 0 0 10px rgba(0,0,0,0.05);
        }

        .score-value {
          font-size: 2rem;
          font-weight: 800;
          color: var(--secondary);
          line-height: 1;
        }

        .score-label {
          font-size: 0.6rem;
          text-transform: uppercase;
          color: var(--text-muted);
          font-weight: 600;
          letter-spacing: 1px;
        }

        .verdict-content {
          flex: 1;
        }

        .verdict-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.5rem;
        }

        .verdict-badge {
          display: inline-block;
          color: white;
          padding: 0.3rem 1rem;
          border-radius: 2rem;
          font-weight: 800;
          font-size: 1.2rem;
          letter-spacing: 0.5px;
        }

        .save-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0.8rem;
          border-radius: 0.75rem;
          font-size: 0.8rem;
          font-weight: 700;
          background: #f1f5f9;
          color: var(--secondary);
          transition: all 0.2s;
        }

        .save-btn:hover:not(:disabled) {
          background: var(--primary-light);
          color: var(--primary-dark);
        }

        .save-btn.saved {
          background: var(--primary);
          color: white;
        }

        .save-btn.guest {
          background: #fdf2f2;
          color: #ef4444;
        }

        .verdict-message {
          font-size: 0.95rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .nutrition-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .mini-stats {
          margin-top: 1.5rem;
          padding-top: 1rem;
          border-top: 1px solid var(--border);
          display: flex;
          gap: 2rem;
        }

        .mini-stat {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .impact-text {
          font-size: 1rem;
          line-height: 1.6;
          color: var(--text);
          margin-bottom: 1.5rem;
        }

        .warning-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .warning-pill {
          background: #fff1f2;
          color: #e11d48;
          padding: 0.2rem 0.6rem;
          border-radius: 0.4rem;
          font-size: 0.75rem;
          font-weight: 700;
          border: 1px solid #fecdd3;
        }

        .confidence {
          font-size: 0.8rem;
          color: var(--text-muted);
          background: var(--background);
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          display: inline-block;
        }

        .alt-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .alt-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--background);
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .alt-item:hover {
          background: var(--primary-light);
          color: var(--primary-dark);
          transform: translateX(5px);
        }

        .alt-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--primary);
        }

        .alt-arrow {
          margin-left: auto;
          opacity: 0.5;
        }
      `}</style>
    </motion.div>
  );
};

// Helper for local categorization
const getCategory = (score) => {
  if (score >= 80) return 'Healthy';
  if (score >= 50) return 'Moderate';
  return 'Unhealthy';
};

const NutritionItem = ({ label, value, unit, max, color }) => {
  const percentage = Math.min(100, (value / max) * 100);
  return (
    <div className="nutrition-item">
      <div className="ni-header">
        <span className="ni-label">{label}</span>
        <span className="ni-value">{value}{unit}</span>
      </div>
      <div className="ni-bar-bg">
        <div 
          className="ni-bar-fill" 
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
      <style jsx>{`
        .nutrition-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .ni-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .ni-label { color: var(--text-muted); }
        .ni-value { color: var(--secondary); }
        .ni-bar-bg {
          height: 6px;
          background: var(--border);
          border-radius: 3px;
          overflow: hidden;
        }
        .ni-bar-fill {
          height: 100%;
          border-radius: 3px;
          transition: width 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ResultsDashboard;
