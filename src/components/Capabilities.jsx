import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const capabilities = [
  {
    num: '01',
    logo: '/LLM Signal Intelligence.svg',
    iconColor: 'blue',
    title: 'LLM Signal Intelligence',
    desc: 'LLMs act as an intelligence layer — reading market text, extracting themes from news, filings, and research, clustering events into patterns, and generating structured summaries from messy inputs.',
    tags: ['TEXT EXTRACTION', 'THEME CLUSTERING', 'SIGNAL RANKING', 'SUMMARISATION'],
  },
  {
    num: '02',
    logo: '/AI for F&O Workflows.svg',
    iconColor: 'green',
    title: 'AI for F&O Workflows',
    desc: 'For derivatives markets, timing and structure matter. Discover and rank signals, screen and validate strategies, analyse volatility regimes, run backtests, and automate alerts and monitoring.',
    tags: ['SIGNAL DISCOVERY', 'STRATEGY SCREENING', 'VOLATILITY ANALYSIS', 'BACKTESTING'],
  },
  {
    num: '03',
    logo: '/AI for Investor Targeting.svg',
    iconColor: 'blue',
    title: 'AI for Investor Targeting',
    desc: 'In-house agentic solutions that identify investor segments, personalise research delivery, automate outreach and qualification, and help teams focus on the right audience with the right context.',
    tags: ['SEGMENT DETECTION', 'PERSONALISATION', 'OUTREACH AUTOMATION', 'ENGAGEMENT LOGIC'],
  },
  {
    num: '04',
    logo: '/Research Infrastructure.svg',
    iconColor: 'green',
    title: 'Research Infrastructure',
    desc: 'Turn unstructured inputs — news, filings, announcements, research — into structured outputs that teams can actually use. A smarter pipeline from raw data to actionable decision-ready intelligence.',
    tags: ['DATA STRUCTURING', 'WORKFLOW AUTOMATION', 'AGENT DEPLOYMENT', 'DECISION SUPPORT'],
  },
];

export default function Capabilities() {
  const [hovered, setHovered] = useState(null);

  return (
    <section id="capabilities" className="capabilities-section">


      <div className="container">
        <div className="cap-header-row">
          <div>
            <div className="section-num-tag">
              <span className="section-num-line" />
              <span>02 / Core Capabilities</span>
            </div>

          </div>

        </div>

        <div className="cap-grid">
          <div className="cap-grid-glow" />
          {capabilities.map((item, idx) => {
            const isHovered = hovered === idx;
            return (
              <div
                key={idx}
                className={`glass-card cap-card ${isHovered ? 'cap-card-hovered' : ''} cap-card-${item.iconColor}`}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Top row */}
                <div className="cap-top">
                  <span className="cap-num">{item.num}</span>
                </div>

                {/* Icon logo */}
                <img src={item.logo} alt="" className="cap-card-logo" />

                <h3 className="cap-title">{item.title}</h3>
                <p className="cap-desc">{item.desc}</p>

                {/* Tags */}
                <div className="cap-tags">
                  {item.tags.map((tag, ti) => (
                    <span key={ti} className="cap-tag">{tag}</span>
                  ))}
                </div>

                {/* Hover arrow link */}
                <div className={`cap-arrow-link ${isHovered ? 'visible' : ''}`}>
                  <ArrowRight size={14} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .capabilities-section {
          padding: 130px 0;
          background: var(--bg-primary);
          position: relative;
        }

        .cap-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 3rem;
          margin-bottom: 4rem;
        }
        .cap-main-title {
          font-size: clamp(2.2rem, 3.5vw, 3rem);
          line-height: 1.1;
          margin-top: 0.25rem;
        }
        .cap-header-sub {
          max-width: 340px;
          color: var(--text-secondary);
          font-size: 0.88rem;
          line-height: 1.7;
          flex-shrink: 0;
          margin-bottom: 0.5rem;
        }

        .cap-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          position: relative;
        }

        .cap-grid-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, #005CDEBF 0%, transparent 70%);
          pointer-events: none;
          z-index: 1;
          filter: blur(50px);
        }

        .cap-card {
          padding: 3rem 2.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
          border-color: rgba(255,255,255,0.04);
          cursor: default;
          transition: border-color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease;
          position: relative;
          z-index: 2;
        }
        .cap-card-hovered.cap-card-blue {
          border-color: rgba(0, 119, 255, 0.2);
          box-shadow: 0 20px 50px rgba(0, 119, 255, 0.07);
        }
        .cap-card-hovered.cap-card-green {
          border-color: rgba(13, 242, 95, 0.18);
          box-shadow: 0 20px 50px rgba(13, 242, 95, 0.06);
        }

        /* Top row */
        .cap-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .cap-num {
          font-family: var(--font-subheader);
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }
        .cap-card-logo {
          width: 28px;
          height: 28px;
          display: block;
          margin-top: 0.5rem;
          margin-bottom: 0.5rem;
          opacity: 0.85;
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .cap-card-hovered .cap-card-logo {
          opacity: 1;
          transform: scale(1.05);
        }

        .cap-title {
          font-family: var(--font-subheader);
          font-size: 1.3rem;
          font-weight: 700;
          color: #fff;
          line-height: 1.25;
        }
        .cap-desc {
          font-size: 0.85rem;
          line-height: 1.72;
          color: var(--text-secondary);
        }

        /* Tags */
        .cap-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-top: 0.25rem;
        }
        .cap-tag {
          font-family: var(--font-subheader);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          color: var(--text-muted);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 0.28rem 0.6rem;
          border-radius: 4px;
          transition: var(--transition-smooth);
        }
        .cap-card-hovered .cap-tag {
          border-color: rgba(255,255,255,0.1);
          color: var(--text-secondary);
        }

        /* Hover arrow */
        .cap-arrow-link {
          position: absolute;
          bottom: 2.75rem;
          right: 2.75rem;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          opacity: 0;
          transform: scale(0.7) rotate(-45deg);
          transition: opacity 0.3s ease, transform 0.3s ease;
        }
        .cap-arrow-link.visible {
          opacity: 1;
          transform: scale(1) rotate(0deg);
        }

        @media (max-width: 900px) {
          .cap-header-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
          }
          .cap-header-sub { max-width: 100%; }
          .cap-grid { grid-template-columns: 1fr; }
          .cap-card { padding: 2.25rem 2rem; }
        }
      `}</style>
    </section>
  );
}
