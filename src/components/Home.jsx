import React from 'react';
import { Activity, ShieldCheck, Zap, Database } from 'lucide-react';

export default function Home({ onNavigate }) {
  return (
    <div className="home-container animate-fade-in">
      <div className="hero-section outline-panel glass">
        <div className="hero-badge mono-text">V.2.0 • TERMINAL_READY</div>
        <h1 className="hero-title">Omni<span className="text-accent">Sent</span></h1>
        <p className="hero-subtitle">
          Advanced algorithmic sentiment tracking for multi-asset portfolios.
          Analyze fragmented market chatter across top-tier financial publications and social networks instantly.
        </p>
        <button className="btn-primary hero-btn" onClick={() => onNavigate('dashboard')}>
          Initialize Terminal
        </button>
      </div>

      <div className="features-grid">
        <div className="feature-card outline-panel glass-card">
          <Activity size={24} className="feature-icon text-accent" />
          <h3>Real-time Aggregation</h3>
          <p>Processes thousands of global data points from sources like Bloomberg, WSJ, Reddit, and X to formulate immediate sentiment scores.</p>
        </div>
        <div className="feature-card outline-panel glass-card">
          <Database size={24} className="feature-icon" style={{color: '#38bdf8'}} />
          <h3>Historical Backtesting</h3>
          <p>Dynamically slice sentiment trendlines across 7, 30, and 90-day rolling windows to identify momentum shifts.</p>
        </div>
        <div className="feature-card outline-panel glass-card">
          <ShieldCheck size={24} className="feature-icon" style={{color: '#10b981'}} />
          <h3>Source Verification</h3>
          <p>Unpack aggregate scores by pivoting between authenticated news channels and speculative social chatter.</p>
        </div>
        <div className="feature-card outline-panel glass-card">
          <Zap size={24} className="feature-icon" style={{color: '#f59e0b'}} />
          <h3>Algorithmic Signals</h3>
          <p>Convert raw noise into clear, actionable Buy/Hold/Sell vectors powered by deterministic scoring systems.</p>
        </div>
      </div>
    </div>
  );
}
