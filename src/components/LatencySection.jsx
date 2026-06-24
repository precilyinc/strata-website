import React, { useState, useRef, useEffect } from 'react';
import { Hourglass, Lightbulb, BarChart3 } from 'lucide-react';

const cards = [
  {
    id: 0,
    title: "YOU'RE ALWAYS LATE TO THE TRADE",
    desc: "By the time you spot an F&O setup, read the chart, and place the order, the premium has moved. Market makers don't wait. Your reaction time is the leak.",
    metrics: [
      { text: '200ms', isBold: true },
      { text: 'Human Reaction Time', isBold: false },
      { text: 'Vs', isBold: false, isMuted: true },
      { text: '3.8ms', isBold: true },
      { text: 'Strata', isBold: false }
    ],
    Icon: Hourglass
  },
  {
    id: 1,
    title: "EMOTION IS NOT A STRATEGY",
    desc: "Panic stops, revenge trades, FOMO entries — retail traders lose 70% of their capital in F&O not because of bad analysis, but because of bad psychology.",
    metrics: [
      { text: '71%', isBold: true },
      { text: 'of NSE retail F&O traders book net losses annually', isBold: false }
    ],
    Icon: Lightbulb
  },
  {
    id: 2,
    title: "YOUR DATA IS SCATTERED AND STALE",
    desc: "Three broker apps. A spreadsheet. A WhatsApp message from your advisor. You are making capital allocation decisions on incomplete, fragmented, hours-old data. That is not a process — it's a guess.",
    metrics: [
      { text: '5+', isBold: true },
      { text: 'tools the average active trader uses just to understand where they stand', isBold: false }
    ],
    Icon: BarChart3
  }
];

export default function LatencySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const autoRef = useRef(null);

  const goTo = (idx) => {
    if (isAnimating || idx === activeIndex) return;
    setIsAnimating(true);
    setActiveIndex(idx);
    setTimeout(() => setIsAnimating(false), 600);
  };

  useEffect(() => {
    autoRef.current = setInterval(() => {
      setActiveIndex(p => (p + 1) % cards.length);
    }, 5000);
    return () => clearInterval(autoRef.current);
  }, []);

  const resetAuto = (idx) => {
    clearInterval(autoRef.current);
    goTo(idx);
    autoRef.current = setInterval(() => {
      setActiveIndex(p => (p + 1) % cards.length);
    }, 5000);
  };

  const getCardPos = (idx) => {
    const diff = (idx - activeIndex + cards.length) % cards.length;
    if (diff === 0) return 'active';
    if (diff === 1) return 'behind-1';
    return 'behind-2';
  };

  return (
    <section id="latency" className="latency-section">
      <div className="container">
        <div className="latency-inner">

          {/* LEFT — Stacked Cards */}
          <div className="deck-col">
            <div className="stacked-deck-container">
              {cards.map((card, idx) => {
                const pos = getCardPos(idx);
                const { Icon } = card;
                return (
                  <div
                    key={card.id}
                    className={`deck-card-stacked ${pos}`}
                    onClick={() => resetAuto(idx)}
                  >
                    <div>
                      <div className="square-icon-box">
                        <Icon size={18} className="card-icon" />
                      </div>
                      <h3 className="deck-card-title">{card.title}</h3>
                      <p className="deck-card-desc">{card.desc}</p>
                    </div>

                    <div>
                      <div className="deck-card-line" />
                      <div className="deck-card-footer">
                        {card.metrics.map((m, i) => (
                          <span
                            key={i}
                            className={`metric-item ${m.isBold ? 'bold' : ''} ${m.isMuted ? 'muted' : ''}`}
                          >
                            {m.text}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            <div className="deck-pagination-dots">
              {cards.map((_, idx) => (
                <span
                  key={idx}
                  className={`deck-dot ${activeIndex === idx ? 'active' : ''}`}
                  onClick={() => resetAuto(idx)}
                />
              ))}
            </div>
          </div>

          {/* RIGHT — Section info */}
          <div className="latency-text-col">
            <div className="section-num-tag">
              <span className="section-num-line" />
              <span>01 / The Problem</span>
            </div>

            <h2 className="latency-headline">
              Manual trading is<br />
              how you lose.<br />
              <span style={{ color: 'var(--color-green)' }}>At scale.</span>
            </h2>

            <p className="latency-body">
              The Indian derivatives market moves in milliseconds. Emotional decisions, missed entries, and bloated broker tools aren't just inconvenient — they're expensive.
            </p>
          </div>

        </div>
      </div>

      <style>{`
        .latency-section {
          padding: 130px 0;
          background: var(--bg-primary);
          position: relative;
          overflow: hidden;
        }
        .latency-inner {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 5rem;
          align-items: center;
        }
        .deck-col {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Deck Card overrides to match Figma */
        .deck-card-stacked {
          background: #14b000;
          color: #ffffff;
          border: none;
          box-shadow: none;
        }
        .deck-card-stacked.active {
          background: #14b000;
          color: #ffffff;
          z-index: 10;
          transform: translateY(0) scale(1);
          opacity: 1;
          box-shadow: 
            0 25px 50px -12px rgba(20, 176, 0, 0.4), 
            0 0 40px rgba(20, 176, 0, 0.2);
          border: none;
        }
        .deck-card-stacked.behind-1 {
          background: #14b000;
          z-index: 5;
          transform: translateY(-20px) scale(0.94);
          opacity: 0.45;
          border: none;
        }
        .deck-card-stacked.behind-2 {
          background: #14b000;
          z-index: 3;
          transform: translateY(-40px) scale(0.88);
          opacity: 0.18;
          border: none;
        }

        .square-icon-box {
          background: rgba(0, 0, 0, 0.2) !important;
          border-radius: 8px;
        }
        .card-icon {
          color: #ffffff;
        }

        .deck-card-title {
          font-size: 1.15rem;
          font-weight: 700;
          margin-top: 1.1rem;
          margin-bottom: 0.8rem;
          font-family: var(--font-subheader);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #ffffff !important;
        }
        .deck-card-desc {
          font-size: 0.82rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.8) !important;
          margin-bottom: 1.2rem;
        }
        .deck-card-line {
          background: rgba(255, 255, 255, 0.15) !important;
          margin-bottom: 1rem;
        }

        /* Inline metrics layout */
        .deck-card-footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-subheader);
          font-size: 0.76rem;
          color: rgba(255, 255, 255, 0.85);
          letter-spacing: 0.02em;
        }
        .metric-item.bold {
          font-weight: 800;
          color: #ffffff;
        }
        .metric-item.muted {
          opacity: 0.6;
          margin: 0 0.15rem;
        }

        /* Text col */
        .latency-text-col {
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .latency-headline {
          font-size: clamp(1.3rem, 2.6vw, 3.2rem);
          line-height: 1.30;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }
        .latency-body {
          color: var(--text-secondary);
          font-size: 0.8rem;
          line-height: 1.75;
          max-width: 420px;
        }

        @media (max-width: 960px) {
          .latency-inner {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .latency-text-col {
            text-align: center;
            align-items: center;
          }
          .latency-body { max-width: 100%; }
        }
      `}</style>
    </section>
  );
}
