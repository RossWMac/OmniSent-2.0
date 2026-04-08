import React from 'react';
import { ShieldAlert, BookOpen, Scale, ArrowLeft } from 'lucide-react';

export default function Methodology({ onNavigate }) {
  return (
    <div className="home-container animate-fade-in" style={{ padding: '3rem 2rem', alignItems: 'flex-start' }}>
      <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto' }}>
        <button className="btn-pill" onClick={() => onNavigate('dashboard')} style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeft size={16} /> Return to Terminal
        </button>

        <h1 className="hero-title" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Methodology & Legal</h1>

        <div className="glass-card outline-panel" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            <BookOpen className="text-accent" /> Algorithmic Sentiment Scoring
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7' }}>
            OmniSent operates on a deterministic algorithmic pipeline that evaluates textual data from financial news publications and social media streams. 
            <br/><br/>
            <strong style={{ color: 'var(--text-primary)' }}>Scoring Mechanism:</strong> Each headline, article snippet, or social media post is ingested and processed using a proprietary Natural Language Processing (NLP) model. The algorithm tokenizes the text and evaluates it against a specialized financial lexicon. It assigns positive numeric weights to bullish terminology (e.g., <em>"upgrade," "beat," "surge"</em>) and negative weights to bearish indicators (e.g., <em>"miss," "delay," "plunge"</em>). Contextual multipliers are applied based on the density of qualitative financial metrics within the text string.
            <br/><br/>
            The core "Code of Conduct" for all numeric sentiment scores displayed on this website strictly adheres to the following continuous scale:
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-sm)', borderTop: '2px solid var(--negative)' }}>
              <h3 className="negative-text mono-text" style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>-1.0 to -0.3</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}><strong>Bearish / Sell:</strong> Indicates highly negative linguistic markers, frequent mentions of missed estimates, or pessimistic prevailing market attitudes.</p>
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-sm)', borderTop: '2px solid var(--neutral)' }}>
              <h3 className="neutral-text mono-text" style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>-0.29 to +0.29</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}><strong>Neutral / Hold:</strong> Indicates conflicting signals, purely informational reporting without bias, or insufficient data density to form a strong conviction.</p>
            </div>
            <div className="glass" style={{ padding: '1rem', borderRadius: 'var(--radius-sm)', borderTop: '2px solid var(--positive)' }}>
              <h3 className="positive-text mono-text" style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}>+0.3 to +1.0</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}><strong>Bullish / Buy:</strong> Indicates overwhelmingly positive catalysts, upgraded analyst ratings, and strong retail trading momentum.</p>
            </div>
          </div>
          
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.7' }}>
            Aggregate scores displayed in the Terminal are mathematically derived by averaging the individual scores of all captured inputs within the selected Time Window and Source Filters. Data points decay evenly and are not weighted by publisher prominence unless explicitly configured.
          </p>
        </div>

        <div className="glass-card outline-panel" style={{ padding: '2.5rem', borderLeft: '4px solid var(--neutral)' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--neutral)' }}>
            <Scale /> Legal Exemption & Disclaimer
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.7', fontSize: '0.95rem' }}>
            <strong>DISCRETIONARY NOTE:</strong> The information, data, analysis, and recommendations provided by OmniSent are solely for educational and informational purposes. The algorithmic signals (including "BUY", "SELL", and "HOLD" ratings, as well as sentiment classifications) are automatically generated by analyzing text patterns and do not constitute personalized investment, financial, legal, or tax advice.
          </p>
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: 'var(--radius-sm)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <ShieldAlert size={24} className="text-accent" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
            <p className="mono-text" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>
              By using this website, you explicitly acknowledge and agree that OmniSent, its developers, and affiliated entities bear absolutely no legal or financial liability for any capital losses, damages, or consequences incurred by individuals or institutions choosing to act upon the metrics or recommendations displayed within this interface. Trading equities and derivatives involves significant risk of loss. Always consult with a licensed fiduciary or registered financial advisor prior to executing capital allocations. Past performance and historical sentiment trends are not indicative of future market returns.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
