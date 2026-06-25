import React from 'react';
import { Settings, Network, LayoutDashboard } from 'lucide-react';

const cardsData = [
  {
    icon: Settings,
    title: "AI native technology platform",
    desc: "Strata is software infrastructure — not a broker, not an advisor, not a fund. We don't hold your money, manage your account, or recommend a single trade. We build the rails that run the strategy you already have.",
    tags: ["SOFTWARE-ONLY", "NO ADVISORY", "NO FUND MANAGEMENT"]
  },
  {
    icon: Network,
    title: "You define it. Agents execute it.",
    desc: "Set your conditions, limits, and logic once. Strata spins up a network of AI agents that monitor the market continuously and relay exactly what you configured — to your own broker account, under your standing authorization. Pause, edit, or kill any agent in one tap.",
    tags: ["USER-DEFINED LOGIC", "MULTI-AGENT EXECUTION", "FULL OVERRIDE CONTROL"]
  },
  {
    icon: LayoutDashboard,
    title: "One dashboard. Every account.",
    desc: "Every broker, every position, every strategy — consolidated in real time. No exports, no reconciling spreadsheets at midnight. Just one screen that tells you exactly what your agents are doing and why.",
    tags: ["MULTI-BROKER", "REAL-TIME SYNC", "AI-PRIORITIZED VIEW"]
  }
];

export default function WhatIsStrata() {
  return (
    <section id="what-is-strata" className="what-strata-section">
      <div className="container">
        <div className="section-num-tag">
          <span className="section-num-line" />
          <span>01 / WHAT IS STRATA</span>
        </div>

        <div className="what-strata-grid">
          {cardsData.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div key={idx} className="glass-card what-card">
                <div className="what-card-header">
                  <div className="card-icon-box">
                    <Icon size={20} className="card-icon-glyph" />
                  </div>
                  <h3 className="what-card-title">{card.title}</h3>
                </div>
                <p className="what-card-desc">{card.desc}</p>
                <div className="card-tag-list">
                  {card.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="card-tag">{tag}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .what-strata-section {
          padding: 100px 0;
          background: var(--bg-primary);
          position: relative;
          z-index: 10;
        }

        .what-strata-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 1.5rem;
        }

        .what-card {
          padding: 2.25rem 2rem;
          display: flex;
          flex-direction: column;
          min-height: 380px;
          height: 100%;
        }

        .card-icon-box {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          color: var(--color-green);
        }

        .card-icon-glyph {
          display: block;
        }

        .what-card-title {
          font-family: var(--font-subheader);
          font-size: 1.15rem;
          font-weight: 700;
          line-height: 1.35;
          letter-spacing: 0.02em;
          color: #fff;
          margin-bottom: 1.1rem;
        }

        .what-card-desc {
          font-size: 0.82rem;
          line-height: 1.65;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          flex-grow: 1;
        }

        .card-tag-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-top: auto;
        }

        .card-tag {
          font-family: var(--font-subheader);
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 0.25rem 0.55rem;
          border-radius: 4px;
          text-transform: uppercase;
          transition: var(--transition-smooth);
        }

        .what-card:hover .card-tag {
          border-color: rgba(13, 242, 95, 0.15);
          color: #fff;
        }

        @media (max-width: 960px) {
          .what-strata-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .what-card {
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
}
