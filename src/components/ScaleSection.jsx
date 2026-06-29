import React, { useState } from 'react';

const sections = [
  {
    num: '01',
    title: 'BUILT FOR SCALE',
    badge: 'SAAS-FIRST',
    colorClass: 'color-blue',
    logo: '/Built for Scale.svg',
    desc: 'Most trading tools break when volume hits. Strata was architected for the opposite — infrastructure that handles thousands of simultaneous live strategies without a millisecond of degradation. One user or ten thousand, the execution speed and uptime stay identical.',
    subtext: 'Sub-4ms relay at peak load  ·  99.9% uptime  ·  Zero client-side infrastructure',
  },
  {
    num: '02',
    title: 'INTELLIGENCE AT THE CORE',
    badge: 'SAAS-FIRST',
    colorClass: 'color-green',
    logo: '/INTELLIGENCE AT THE CORE.svg',
    desc: "Strata's AI isn't a feature bolted onto a trading app — it's the foundation everything else runs on. It simultaneously tracks IV skew, OI concentration, delta exposure, and your risk thresholds in real time, and acts within your rules before you've finished reading the screen.",
    subtext: '200+ variables per strategy · Nil on 15yr NSE data · Real-time anomaly detection',
  },
  {
    num: '03',
    title: 'DESIGNED FOR WHAT MATTERS',
    badge: 'SAAS-FIRST',
    colorClass: 'color-blue',
    logo: '/DESIGNED FOR WHAT MATTERS.svg',
    desc: "The best platform isn't the one with the most features. It's the one that surfaces the right information at exactly the right moment. One consolidated view, AI-prioritised, updated live — showing what needs attention and cutting everything that doesn't.",
    subtext: 'Signal-over-noise design · Context-aware dashboard · AI-prioritised alerts',
  },
  {
    num: '04',
    title: 'BUILT FOR THE MARKET LAYER',
    badge: 'SAAS-FIRST',
    colorClass: 'color-green',
    logo: '/BUILT FOR THE MARKET LAYER.svg',
    desc: "Strata wasn't built globally and adapted for India. It was built for NSE and BSE from day one. BankNifty expiry behavior, SEBI margin rules, broker API limits at 9:08am — these aren't afterthoughts. They're the architecture.",
    subtext: 'NSE/BSE native · F&O market-structure aware · Broker API optimized',
  },
];

export default function ScaleSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = sections[activeIdx];

  return (
    <section id="scale" className="scale-section">


      <div className="container">
        <div className="section-num-tag">
          <span className="section-num-line" />
          <span>03 / Why Strata</span>
        </div>

        <div className="why-strata-grid">
          {/* Active large card */}
          <div className={`why-large-card ${active.colorClass}`}>
            <div className="card-top">
              <span className="num-label">{active.num}</span>
              <span className="saas-badge">{active.badge}</span>
            </div>

            {/* Icon visual */}
            <div className="wlc-icon-wrap">
              <img src={active.logo} alt="" className="wlc-logo-img" />
            </div>

            <div className="card-content">
              <h3 className="card-title">{active.title}</h3>
              <p className="card-desc">{active.desc}</p>
              <div className="card-subtext">
                {active.subtext.split('·').map((item, idx) => (
                  <span key={idx} className="subtext-item">
                    {item.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Vertical inactive bars */}
          {sections
            .filter((_, i) => i !== activeIdx)
            .map((item, i) => {
              const origIdx = sections.indexOf(item);
              return (
                <div
                  key={origIdx}
                  className="why-vertical-bar"
                  onClick={() => setActiveIdx(origIdx)}
                  style={{ '--bar-color': origIdx % 2 === 0 ? 'var(--color-blue)' : 'var(--color-green)' }}
                >
                  <span className="num-label" style={{ color: 'var(--bar-color)' }}>{item.num}</span>
                  <div className="vertical-text">{item.title}</div>
                  <div className="vertical-indicator-line" />
                </div>
              );
            })}
        </div>
      </div>

      <style>{`
        .scale-section {
          padding: 50px 0;
          background: var(--bg-primary);
          position: relative;
          overflow: hidden;
        }

        /* Icon visual in active card */
        .wlc-icon-wrap {
          margin: 1.5rem 0;
          flex-shrink: 0;
          display: flex;
          align-items: center;
        }

        .wlc-logo-img {
          width: 80px;
          height: 80px;
          display: block;
        }

        .card-subtext {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 0.85rem;
        }

        .subtext-item {
          display: inline-flex;
          align-items: center;
        }

        .subtext-item:not(:last-child)::after {
          content: '·';
          margin-left: 1rem;
          opacity: 0.5;
        }

        .why-vertical-bar {
          border: 1px solid var(--bar-color) !important;
          transition: var(--transition-smooth);
        }

        .why-vertical-bar:hover {
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.02);
        }

        .why-vertical-bar .vertical-text {
          color: var(--bar-color) !important;
        }

        .why-vertical-bar .vertical-indicator-line {
          width: 1px;
          height: 36px;
          background: var(--bar-color);
          opacity: 0.3;
          margin-top: auto;
        }

        @media (max-width: 600px) {
          .card-subtext {
            flex-direction: column;
            gap: 0.4rem;
            align-items: flex-start;
          }
          
          .subtext-item::after {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}


