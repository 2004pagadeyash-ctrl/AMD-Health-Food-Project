import React, { useEffect, useState } from 'react';
import { historyAPI } from '../services/api';
import { Calendar, Trash2, ArrowRight, Activity, ChevronRight, LayoutGrid, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HistoryView = ({ onSelectRecord }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const { data } = await historyAPI.getHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to fetch history', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    try {
      await historyAPI.deleteHistory(id);
      setHistory(history.filter(item => item._id !== id));
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (loading) return <div className="history-loading">Loading your health history...</div>;

  return (
    <div className="history-view">
      <div className="history-header">
        <h2 className="section-title"><Clock size={24} /> My Meal History</h2>
        <div className="stats-row">
           <div className="stat-pill"><b>{history.length}</b> Scans Total</div>
           <div className="stat-pill"><b>{Math.round(history.reduce((a, b) => a + b.score, 0) / (history.length || 1))}</b> Avg Score</div>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="empty-history card">
          <LayoutGrid size={48} strokeWidth={1} style={{ opacity: 0.2, marginBottom: '1rem' }} />
          <p>You haven't saved any meal analyses yet.</p>
          <span>Start by scanning a meal above!</span>
        </div>
      ) : (
        <div className="history-list">
          <AnimatePresence>
            {history.map((record, index) => (
              <motion.div 
                key={record._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="history-item card"
                onClick={() => onSelectRecord(record)}
              >
                <div className="item-main">
                  <div className="item-score" style={{ color: getScoreColor(record.score) }}>
                    {record.score}
                  </div>
                  <div className="item-info">
                    <span className="item-name">{record.foodName}</span>
                    <span className="item-meta">
                      <Calendar size={12} /> {new Date(record.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="item-badges">
                   <div className="badge goal-badge">{record.healthProfile}</div>
                   <div className={`badge decision-badge ${record.decision.toLowerCase()}`}>
                     {record.decision}
                   </div>
                </div>

                <div className="item-actions">
                  <button onClick={(e) => handleDelete(e, record._id)} className="delete-btn">
                    <Trash2 size={16} />
                  </button>
                  <ChevronRight size={20} className="chevron" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <style jsx>{`
        .history-view {
          margin-top: 4rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
        }

        .history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .stats-row {
          display: flex;
          gap: 1rem;
        }

        .stat-pill {
          background: white;
          padding: 0.4rem 1rem;
          border-radius: 2rem;
          font-size: 0.85rem;
          border: 1px solid var(--border);
          color: var(--text-muted);
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.5rem;
        }

        .empty-history {
          text-align: center;
          padding: 4rem;
          color: var(--text-muted);
        }

        .history-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .history-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          cursor: pointer;
          transition: all 0.2s;
          border-left: 4px solid transparent;
        }

        .history-item:hover {
          transform: translateX(8px);
          border-left-color: var(--primary);
          box-shadow: var(--shadow-lg);
        }

        .item-main {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex: 1;
        }

        .item-score {
          font-size: 1.5rem;
          font-weight: 800;
          width: 40px;
        }

        .item-info {
          display: flex;
          flex-direction: column;
        }

        .item-name {
          font-weight: 700;
          font-size: 1.1rem;
          color: var(--secondary);
        }

        .item-meta {
          font-size: 0.8rem;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .item-badges {
          display: flex;
          gap: 0.75rem;
          margin: 0 2rem;
        }

        .badge {
          padding: 0.25rem 0.75rem;
          border-radius: 2rem;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }

        .goal-badge {
          background: #f1f5f9;
          color: var(--text-muted);
        }

        .decision-badge.eat { background: var(--primary-light); color: var(--primary-dark); }
        .decision-badge.limit { background: #fef3c7; color: #92400e; }
        .decision-badge.skip { background: #fee2e2; color: #991b1b; }

        .item-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .delete-btn {
          color: #ef4444;
          background: none;
          opacity: 0.5;
          transition: opacity 0.2s;
        }

        .delete-btn:hover { opacity: 1; }
        .chevron { color: var(--border); }

        .history-loading {
          text-align: center;
          padding: 4rem;
          color: var(--text-muted);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

const getScoreColor = (score) => {
  if (score >= 80) return '#10b981';
  if (score >= 50) return '#f59e0b';
  return '#ef4444';
};

export default HistoryView;
