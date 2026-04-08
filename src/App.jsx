import React, { useState, useEffect } from 'react';
import './index.css';
import './App.css';
import Sidebar from './components/Sidebar';
import ScoreOverview from './components/ScoreOverview';
import SentimentChart from './components/SentimentChart';
import SourceFeed from './components/SourceFeed';
import Home from './components/Home';
import Methodology from './components/Methodology';
import SourcesDirectory from './components/SourcesDirectory';
import { fetchSentimentData } from './services/mockDataService';
import { Terminal, LayoutDashboard } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [tickers, setTickers] = useState(['AAPL', 'NVDA']);
  const [daysWindow, setDaysWindow] = useState(30);
  const [sourceType, setSourceType] = useState('all');

  const [dashboardData, setDashboardData] = useState({ data: [], aggregateScore: 0, trend: [] });

  useEffect(() => {
    let active = true;
    fetchSentimentData(tickers.join(','), daysWindow, sourceType)
      .then(res => {
        if (active) setDashboardData(res);
      })
      .catch(console.error);
    return () => { active = false; };
  }, [tickers, daysWindow, sourceType]);

  const { data, aggregateScore, trend } = dashboardData;

  if (currentView === 'home') {
    return (
      <div className="app-wrapper">
        <Home onNavigate={setCurrentView} />
      </div>
    );
  }

  if (currentView === 'methodology') {
    return (
      <div className="app-wrapper">
        <Methodology onNavigate={setCurrentView} />
      </div>
    );
  }

  if (currentView === 'sources') {
    return (
      <div className="app-wrapper">
        <SourcesDirectory onNavigate={setCurrentView} />
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <nav className="global-nav outline-panel glass">
         <div className="nav-brand" onClick={() => setCurrentView('home')} style={{ cursor: 'pointer' }}>
            <Terminal className="text-accent" size={20} />
            <span className="hero-title" style={{ fontSize: '1.2rem', marginBottom: 0 }}>Omni<span className="text-accent">Sent</span></span>
         </div>
         <div className="nav-actions" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
           <button className="btn-pill" onClick={() => setCurrentView('sources')}>Sources Directory</button>
           <button className="btn-pill" onClick={() => setCurrentView('methodology')}>Methodology & Legal</button>
           <span className="mono-text" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>STATUS: <span style={{color: 'var(--positive)'}}>ONLINE</span></span>
         </div>
      </nav>

      <div className="app-container">
        <Sidebar 
          tickers={tickers}
          setTickers={setTickers}
          daysWindow={daysWindow}
          setDaysWindow={setDaysWindow}
          sourceType={sourceType}
          setSourceType={setSourceType}
        />
        
        <main className="main-content">
          <header className="top-bar glass outline-panel" style={{ padding: '1rem 1.5rem' }}>
            <div>
              <h1 className="text-glow" style={{ fontSize: '1.75rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <LayoutDashboard size={24} className="text-accent"/> Analysis Terminal
              </h1>
              <p className="mono-text" style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>DATA_STREAM_ACTIVE // AGGREGATING_SOURCES</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span className="badge neutral mono-text" style={{ letterSpacing: '2px' }}>LIVE</span>
            </div>
          </header>

          <ScoreOverview aggregateScore={aggregateScore} />
          
          <div className="content-grid">
            <SentimentChart trendData={trend} />
            <SourceFeed feedData={data} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
