import React from 'react';
import { Database, ArrowLeft, Globe, Hash } from 'lucide-react';

export default function SourcesDirectory({ onNavigate }) {
  const newsSources = [
    { 
      name: "Bloomberg", 
      desc: "Premium financial news and real-time market reporting.",
      why: "Considered the gold standard for institutional data and breaking corporate announcements.",
      bias: "May lean towards institutional perspectives; sometimes slow to capture rapidly evolving retail sentiment."
    },
    { 
      name: "Wall Street Journal", 
      desc: "Detailed corporate journalism and economic analysis.",
      why: "Provides deep-dive investigations and highly vetted financial reporting.",
      bias: "Editorial stance can influence macroeconomic interpretations; typically favors traditional fundamental analysis over momentum."
    },
    { 
      name: "Reuters", 
      desc: "Global rapid-response news wire.",
      why: "Delivers purely factual, objective breaking news globally without commentary.",
      bias: "Minimal bias, though its strict objectivity can sometimes strip away the underlying emotional market context."
    },
    { 
      name: "Financial Times", 
      desc: "International finance coverage.",
      why: "Excellent for capturing macroeconomic sentiment outside the US markets.",
      bias: "Heavily European/Global macro focus; may underrepresent niche US domestic equities."
    },
    { 
      name: "CNBC", 
      desc: "Live market coverage and analyst interviews.",
      why: "Highly reactive to intraday volatility and directly influences retail day-traders.",
      bias: "Often sensationalizes short-term price action to drive viewership and engagement."
    },
    { 
      name: "MarketWatch", 
      desc: "Stock market updates and investing news.",
      why: "A prevalent source for accessible, quick-hit retail investing news.",
      bias: "Can feature clickbait headlines tailored for retail investors, potentially exaggerating minor daily moves."
    },
    { 
      name: "Yahoo Finance", 
      desc: "Aggregated quantitative data and broad retail coverage.",
      why: "The most widely used financial aggregator, providing a massive baseline for mainstream retail sentiment.",
      bias: "Aggregates from numerous third parties, meaning the quality and bias can vary wildly depending on the original author."
    },
    { 
      name: "Barron's", 
      desc: "Premium weekly financial publication and market commentary.",
      why: "Crucial for capturing high-level, macro-economic perspectives often read by high-net-worth investors.",
      bias: "Can sometimes be overly conservative or slow to recognize disruptive momentum plays."
    },
    { 
      name: "TipRanks", 
      desc: "Wall Street analyst tracking and aggregated price targets.",
      why: "Provides highly quantitative, measurable aggregations of what licensed institutional analysts are signaling.",
      bias: "Analyst ratings frequently lag behind actual market movements and can be biased by the analyst's banking relationships."
    },
    { 
      name: "The Motley Fool", 
      desc: "Prolific retail stock-picking service and long-form analysis.",
      why: "Highly influential among everyday retail investors looking for long-term growth narratives.",
      bias: "Heavy use of clickbait marketing; structurally biased towards 'buy and hold' bullish optimism."
    },
    { 
      name: "Seeking Alpha", 
      desc: "Crowdsourced fundamental equity research.",
      why: "Delivers incredibly deep, niche fundamental analysis from individual contributors that major institutions miss.",
      bias: "Quality varies drastically by author; contributors often possess undisclosed financial stakes in the equities they cover."
    }
  ];

  const socialSources = [
    { 
      name: "X (formerly Twitter)", 
      desc: "High-velocity retail commentary and breaking news distribution.",
      why: "The fastest platform for discovering breaking news, CEO statements, and raw retail panic/euphoria.",
      bias: "Extremely noisy and susceptible to bot manipulation, 'pump and dump' schemes, and extreme emotional overreactions."
    },
    { 
      name: "Reddit /r/wallstreetbets", 
      desc: "High-volatility retail trading sentiment and momentum indicators.",
      why: "Crucial for tracking retail momentum, meme-stock rallies, and highly leveraged speculative sentiment.",
      bias: "Inherently irrational and hyper-speculative. Cult-like mentalities often divorce sentiment entirely from fundamental reality."
    },
    { 
      name: "Reddit /r/investing", 
      desc: "Long-term fundamental retail analysis.",
      why: "Provides crowdsourced due diligence and more rational, conservative retail sentiment.",
      bias: "Often overly risk-averse and slow to react to genuine momentum shifts or disruptive technologies."
    },
    { 
      name: "StockTwits", 
      desc: "Dedicated micro-blogging for traders.",
      why: "Built specifically for stock discussions, providing a pure, unfiltered stream of active trader sentiment tagged strictly by ticker.",
      bias: "Echo-chamber dynamics; heavily biased by users 'talking their book' (promoting stocks they already own)."
    },
    { 
      name: "LinkedIn", 
      desc: "Professional corporate commentary and institutional insights.",
      why: "Valuable for reading between the lines of corporate PR, hiring trends, and professional macroeconomic opinions.",
      bias: "Overwhelmingly positive and sanitized ('toxic positivity') due to the professional networking nature of the platform."
    }
  ];

  return (
    <div className="home-container animate-fade-in" style={{ padding: '3rem 2rem', alignItems: 'flex-start' }}>
      <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto' }}>
        <button className="btn-pill" onClick={() => onNavigate('dashboard')} style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ArrowLeft size={16} /> Return to Terminal
        </button>

        <h1 className="hero-title" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Sources Directory</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: '1.7' }}>
          OmniSent's algorithms dynamically scrape, parse, and weigh sentiment from the world's leading financial and social network platforms. Below is the active citation registry denoting components in the current data stream. 
        </p>

        <div className="glass-card outline-panel" style={{ padding: '2.5rem', marginBottom: '2rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            <Globe className="text-accent" /> Institutional & News Affiliates
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {newsSources.map(s => (
              <div key={s.name} className="glass" style={{ padding: '1.2rem', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <h3 className="mono-text" style={{ fontSize: '1.1rem' }}>{s.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '500' }}>{s.desc}</p>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  <strong style={{ color: 'var(--accent-primary)' }}>Why Chosen:</strong> {s.why}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--negative)' }}>Potential Bias:</strong> {s.bias}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card outline-panel" style={{ padding: '2.5rem' }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
            <Hash style={{ color: '#38bdf8' }} /> Retail & Social Networks
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {socialSources.map(s => (
              <div key={s.name} className="glass" style={{ padding: '1.2rem', borderRadius: 'var(--radius-sm)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <h3 className="mono-text" style={{ fontSize: '1.1rem' }}>{s.name}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: '500' }}>{s.desc}</p>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                  <strong style={{ color: '#38bdf8' }}>Why Chosen:</strong> {s.why}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <strong style={{ color: 'var(--negative)' }}>Potential Bias:</strong> {s.bias}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
