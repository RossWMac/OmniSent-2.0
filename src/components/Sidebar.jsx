import React, { useState } from 'react';
import { Search, Calendar, Filter } from 'lucide-react';
import VALID_TICKERS from '../assets/all_tickers.json';

export default function Sidebar({ tickers, setTickers, daysWindow, setDaysWindow, sourceType, setSourceType }) {
  const [inputValue, setInputValue] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddTicker = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (inputValue.trim()) {
      const inputTickers = inputValue.split(',').map(t => t.trim().toUpperCase()).filter(t => t);
      
      const validated = [];
      
      for (const t of inputTickers) {
        if (tickers.includes(t)) continue;
        
        if (VALID_TICKERS.includes(t) || t === 'AAPL' || t === 'TSLA' || t === 'NVDA') {
           validated.push(t);
        } else {
           setErrorMsg(`"${t}" Can't Be Found`);
           return;
        }
      }
      
      if (validated.length > 0) {
        setTickers([...tickers, ...validated]);
        setInputValue('');
      } else if (inputTickers.length > 0) {
        setErrorMsg("Already tracking this ticker.");
      }
    }
  };

  const removeTicker = (ticker) => {
    setTickers(tickers.filter(t => t !== ticker));
  };

  return (
    <aside className="glass sidebar">
      <div className="sidebar-section">
        <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }} className="text-gradient">Analyzed Stocks</h2>
        <form onSubmit={handleAddTicker} className="form-group">
          <div className="form-group-relative">
            <Search className="form-icon" />
            <input 
              type="text" 
              className={`input-field input-with-icon ${errorMsg ? 'error-pulse' : ''}`} 
              placeholder="e.g. AAPL"
              value={inputValue}
              onChange={e => {
                setInputValue(e.target.value);
                setErrorMsg('');
              }}
            />
          </div>
          <button type="submit" className="btn-primary">
             Add
          </button>
        </form>
        {errorMsg && <div style={{color: 'var(--negative)', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: 'bold'}}>{errorMsg}</div>}
        <div className="tag-list">
          {tickers.map(ticker => (
            <span key={ticker} className="badge neutral tag-item">
              {ticker}
              <button type="button" onClick={() => removeTicker(ticker)}>&times;</button>
            </span>
          ))}
          {tickers.length === 0 && <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>No tickers added</span>}
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">
          <Calendar size={16} /> Time Window
        </h3>
        <div className="btn-group-row">
          {[7, 30, 90].map(days => (
            <button 
              key={days} 
              className={`btn-pill ${daysWindow === days ? 'active' : ''}`}
              onClick={() => setDaysWindow(days)}
            >
              {days} Days
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">
          <Filter size={16} /> Source Filter
        </h3>
        <div className="btn-group-col">
          <button className={`btn-pill ${sourceType === 'all' ? 'active' : ''}`} onClick={() => setSourceType('all')}>All Sources</button>
          <button className={`btn-pill ${sourceType === 'news' ? 'active' : ''}`} onClick={() => setSourceType('news')}>News Articles</button>
          <button className={`btn-pill ${sourceType === 'social' ? 'active' : ''}`} onClick={() => setSourceType('social')}>Social Media</button>
        </div>
      </div>
    </aside>
  );
}
