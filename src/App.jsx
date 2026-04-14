import React, { useState, useEffect } from 'react';
import Scanner from './components/Scanner';
import GoalSelector from './components/GoalSelector';
import ResultsDashboard from './components/ResultsDashboard';
import AuthModal from './components/AuthModal';
import HistoryView from './components/HistoryView';
import { loadModel } from './services/classifier';
import { authAPI } from './services/api';
import { Activity, ShieldCheck, Info, User, LogOut, History, Scan } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [goal, setGoal] = useState('general');
  const [scanResult, setScanResult] = useState(null);
  const [modelReady, setModelReady] = useState(false);
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [view, setView] = useState('scan'); // 'scan' or 'history'

  useEffect(() => {
    loadModel().then(() => setModelReady(true));
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('nutriscan_token');
    if (token) {
      try {
        const { data } = await authAPI.getMe();
        setUser(data);
      } catch (err) {
        localStorage.removeItem('nutriscan_token');
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('nutriscan_token');
    setUser(null);
    setView('scan');
  };

  const handleScanResult = (result) => {
    setScanResult(result);
  };

  const handleReset = () => {
    setScanResult(null);
  };

  return (
    <div className="app-wrapper">
      <header className="main-header glass">
        <div className="container header-container">
          <div className="logo" onClick={() => setView('scan')} style={{ cursor: 'pointer' }}>
            <div className="logo-icon premium-gradient">
              <ShieldCheck color="white" size={24} />
            </div>
            <span className="logo-text">NutriScan <span className="logo-accent">AI</span></span>
          </div>

          <nav className="header-nav">
            <button 
              className={`nav-item ${view === 'scan' ? 'active' : ''}`} 
              onClick={() => setView('scan')}
            >
              <Scan size={18} /> Scanner
            </button>
            {user && (
              <button 
                className={`nav-item ${view === 'history' ? 'active' : ''}`} 
                onClick={() => setView('history')}
              >
                <History size={18} /> History
              </button>
            )}
            
            <div className="auth-section">
              {user ? (
                <div className="user-profile">
                  <div className="user-info">
                    <span className="user-name">Hi, {user.name.split(' ')[0]}</span>
                  </div>
                  <button className="logout-btn" onClick={handleLogout} title="Logout">
                    <LogOut size={18} />
                  </button>
                </div>
              ) : (
                <button className="nav-btn" onClick={() => setShowAuth(true)}>
                  <User size={18} /> Sign In
                </button>
              )}
            </div>
          </nav>
        </div>
      </header>

      <main className="container main-content">
        <AnimatePresence mode="wait">
          {view === 'scan' ? (
            <motion.div 
              key="scan-view"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <section className="hero-section">
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="hero-badge"
                >
                  <Activity size={14} /> Smart Nutrition Analysis
                </motion.div>
                <h1>Better Choices, <br /><span className="text-gradient">Healthier You.</span></h1>
                <p className="hero-subtitle">
                  Instantly analyze your food's nutritional value and get personalized health decisions 
                  powered by edge-AI. Designed for your specific wellness goals.
                </p>
              </section>

              <section className="interaction-section">
                <div className="config-panel card">
                   <GoalSelector selectedGoal={goal} onSelect={setGoal} />
                </div>

                <Scanner onResult={handleScanResult} onReset={handleReset} />
                
                {scanResult && (
                  <ResultsDashboard 
                    food={scanResult} 
                    goalId={goal} 
                    isLoggedIn={!!user}
                    onAuthRequired={() => setShowAuth(true)}
                  />
                )}
              </section>
            </motion.div>
          ) : (
            <motion.div 
              key="history-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <HistoryView onSelectRecord={(rec) => {
                setScanResult(rec);
                setView('scan');
              }} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showAuth && (
          <AuthModal 
            onClose={() => setShowAuth(false)} 
            onAuthSuccess={(userData) => setUser(userData)}
          />
        )}
      </AnimatePresence>

      <footer className="main-footer">
        <div className="container footer-content">
          <p>© 2026 NutriScan AI. Built for Hackathon Excellence.</p>
          <div className="footer-links">
            <Info size={16} /> Powered by Edge AI + Cloud Sync
          </div>
        </div>
      </footer>

      <style jsx>{`
        .app-wrapper {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .main-header {
          position: sticky;
          top: 0;
          z-index: 100;
          height: 80px;
          display: flex;
          align-items: center;
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-text {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--secondary);
          letter-spacing: -0.5px;
        }

        .logo-accent {
          color: var(--primary);
        }

        .header-nav {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--text-muted);
          background: none;
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          transition: all 0.2s;
        }

        .nav-item:hover, .nav-item.active {
          color: var(--primary-dark);
          background: var(--primary-light);
        }

        .auth-section {
          margin-left: 1rem;
        }

        .nav-btn {
          background: var(--secondary);
          color: white;
          padding: 0.6rem 1.2rem;
          border-radius: 2rem;
          font-weight: 600;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: white;
          padding: 0.4rem 0.6rem 0.4rem 1rem;
          border-radius: 2rem;
          border: 1px solid var(--border);
        }

        .user-name {
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--secondary);
        }

        .logout-btn {
          background: #f1f5f9;
          color: #ef4444;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .logout-btn:hover {
          background: #fee2e2;
        }

        .main-content {
          flex: 1;
          padding-top: 4rem;
          padding-bottom: 6rem;
        }

        .hero-section {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 4rem;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--primary-light);
          color: var(--primary-dark);
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-size: 0.85rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        h1 {
          font-size: 4rem;
          letter-spacing: -2px;
          margin-bottom: 1.5rem;
        }

        .text-gradient {
          background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .interaction-section {
          max-width: 1000px;
          margin: 0 auto;
        }

        .config-panel {
          margin-bottom: 2rem;
          border-radius: 1.5rem;
        }

        .main-footer {
          background: white;
          border-top: 1px solid var(--border);
          padding: 2rem 0;
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }

        .footer-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        @media (max-width: 768px) {
          h1 { font-size: 2.5rem; }
          .header-nav { display: none; }
        }
      `}</style>
    </div>
  );
}

export default App;
