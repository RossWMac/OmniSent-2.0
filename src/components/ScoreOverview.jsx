import React from 'react';

export default function ScoreOverview({ aggregateScore }) {
  // Determine trend and signal based on score
  let signal = 'HOLD';
  let trendClass = 'neutral-text';
  let trendWord = 'Neutral';

  if (aggregateScore >= 0.3) {
    signal = 'BUY';
    trendClass = 'positive-text';
    trendWord = 'Bullish';
  } else if (aggregateScore <= -0.3) {
    signal = 'SELL';
    trendClass = 'negative-text';
    trendWord = 'Bearish';
  }

  // Formatting score to +x.xx or -x.xx
  const formattedScore = aggregateScore > 0 ? `+${aggregateScore.toFixed(2)}` : aggregateScore.toFixed(2);

  return (
    <div className="dashboard-grid">
      <div className="glass-card overview-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <h3>Aggregate Sentiment</h3>
        <div className={`score ${trendClass}`}>{formattedScore}</div>
        <div className="subtext">Ranging from -1.0 to +1.0</div>
      </div>
      
      <div className="glass-card overview-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <h3>Market Trend</h3>
        <div className={`score ${trendClass}`}>
          {trendWord}
        </div>
        <div className="subtext">Based on current time window</div>
      </div>

      <div className="glass-card overview-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
        <h3>AI Trading Signal</h3>
        <div className={`score ${trendClass}`}>{signal}</div>
        <div className="subtext">Algorithmic recommendation</div>
      </div>
    </div>
  );
}
