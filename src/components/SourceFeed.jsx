import { MessageSquare, Newspaper, Clock, Hash, ExternalLink } from 'lucide-react';

export default function SourceFeed({ feedData }) {
  if (!feedData || feedData.length === 0) {
    return (
       <div className="glass-card feed-container animate-fade-in outline-panel">
         <h2 className="feed-header text-glow">Activity Feed</h2>
         <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            <span className="mono-text">WAITING_FOR_DATA_STREAM...</span>
         </div>
       </div>
    );
  }

  return (
    <div className="glass-card feed-container animate-fade-in outline-panel" style={{ animationDelay: '0.4s' }}>
      <h2 className="feed-header text-glow">Data Stream ({feedData.length})</h2>
      <div className="feed-list">
        {feedData.map((item, index) => {
          const isNews = item.type === 'news';
          
          return (
            <div key={item.id} className="feed-item" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="feed-item-header">
                <div className="feed-item-meta">
                  <span className="feed-badge mono-text neutral" style={{ marginRight: '0.5rem' }}>
                    <Hash size={10} style={{ display: 'inline', marginBottom: '2px' }} /> {item.ticker}
                  </span>
                  {isNews ? <Newspaper size={12} className="meta-icon text-accent" /> : <MessageSquare size={12} className="meta-icon" style={{color: '#38bdf8'}} />}
                  <span className="publisher-label">{item.publisher}</span>
                  <span style={{ fontSize: '10px', color: 'var(--border-color)' }}>|</span>
                  <Clock size={12} className="meta-icon" />
                  <span>{item.date.toLocaleDateString()}</span>
                </div>
                <div className={`badge ${item.classification}`}>
                  {(item.score > 0 ? '+' : '')}{item.score.toFixed(2)}
                </div>
              </div>
              <div className="feed-item-text">
                {item.text}
                <a href={item.url} target="_blank" rel="noopener noreferrer" title="View Source" style={{
                  display: 'inline-flex', alignItems: 'center', marginLeft: '0.75rem', 
                  color: 'var(--accent-primary)', fontSize: '0.75rem', textDecoration: 'none', 
                  opacity: 0.7, padding: '2px 4px', borderRadius: '4px', border: '1px solid rgba(56, 189, 248, 0.2)'
                }}>
                  <ExternalLink size={10} style={{ marginRight: '3px' }}/> Source
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
