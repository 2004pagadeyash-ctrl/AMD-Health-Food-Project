import React from 'react';
import { goalProfiles } from '../data/nutritionDB';
import { Target, Activity, Heart, Flame, Shield } from 'lucide-react';

const icons = {
  general: Shield,
  diabetes: Heart,
  weightLoss: Flame,
  gym: Activity,
  highBP: Target
};

const GoalSelector = ({ selectedGoal, onSelect }) => {
  return (
    <div className="goal-selector">
      <h3 style={{ marginBottom: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        Select Your Health Goal
      </h3>
      <div className="goal-grid">
        {Object.values(goalProfiles).map((goal) => {
          const Icon = icons[goal.id];
          return (
            <button
              key={goal.id}
              className={`goal-card ${selectedGoal === goal.id ? 'active' : ''}`}
              onClick={() => onSelect(goal.id)}
            >
              <div className="icon-wrapper">
                <Icon size={20} />
              </div>
              <div className="goal-info">
                <span className="goal-label">{goal.label}</span>
                <span className="goal-desc">{goal.description}</span>
              </div>
            </button>
          );
        })}
      </div>

      <style jsx>{`
        .goal-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }
        .goal-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 1rem;
          text-align: left;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .goal-card:hover {
          border-color: var(--primary);
          transform: translateY(-2px);
          box-shadow: var(--shadow);
        }
        .goal-card.active {
          border-color: var(--primary);
          background: var(--primary-light);
          box-shadow: 0 0 0 2px var(--primary);
        }
        .icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: #f1f5f9;
          color: var(--primary-dark);
        }
        .active .icon-wrapper {
          background: var(--primary);
          color: white;
        }
        .goal-info {
          display: flex;
          flex-direction: column;
        }
        .goal-label {
          font-weight: 600;
          color: var(--secondary);
          font-size: 0.95rem;
        }
        .goal-desc {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
};

export default GoalSelector;
