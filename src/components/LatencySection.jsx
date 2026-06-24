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
    title: 'EMOTION IS NOT A STRATEGY',
    desc: 'Panic stops, revenge trades, FOMO entries — retail traders lose 70% of their capital in F&O not because of bad analysis, but because of bad psychology.',
    metrics: [
      { text: '71%', isBold: true },
      { text: 'of NSE retail F&O traders book net losses annually', isBold: false }
    ],
    Icon: Lightbulb
  },
  {
    id: 2,
    title: 'YOUR DATA IS SCATTERED AND STALE',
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

    setTimeout(() => {
      setIsAnimating(false);
    }, 600);
  };

  useEffect(() => {
    autoRef.current = setInterval(() => {
      setActiveIndex((previousIndex) => (previousIndex + 1) % cards.length);
    }, 5000);

    return () => clearInterval(autoRef.current);
  }, []);

  const resetAuto = (idx) => {
    clearInterval(autoRef.current);

    goTo(idx);

    autoRef.current = setInterval(() => {
      setActiveIndex((previousIndex) => (previousIndex + 1) % cards.length);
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
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        resetAuto(idx);
                      }
                    }}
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
                        {card.metrics.map((metric, metricIndex) => (
                          <span
                            key={metricIndex}
                            className={`metric-item ${metric.isBold ? 'bold' : ''} ${metric.isMuted ? 'muted' : ''
                              }`}
                          >
                            {metric.text}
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
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      resetAuto(idx);
                    }
                  }}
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
              Manual trading is
              <br />
              how you lose.
              <br />
              <span>At scale.</span>
            </h2>

            <p className="latency-body">
              The Indian derivatives market moves in milliseconds. Emotional
              decisions, missed entries, and bloated broker tools aren't just
              inconvenient — they're expensive.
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
          min-width: 0;
        }

        /* Card deck wrapper */
        .stacked-deck-container {
          position: relative;
          width: min(100%, 460px);
          height: 340px;
          margin: 0 auto;
        }

        /* Main card */
        .deck-card-stacked {
          position: absolute;
          inset: 0;
          width: 100%;
          min-height: 300px;
          padding: 2.1rem 2rem 1.7rem;
          border-radius: 22px;
          background: #14b000;
          color: #ffffff;
          border: none;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          cursor: pointer;
          transform-origin: center;
          transition:
            transform 600ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 600ms ease,
            filter 600ms ease,
            background 600ms ease;
          overflow: hidden;
          box-sizing: border-box;
        }

        /* Front / visible card */
        .deck-card-stacked.active {
          z-index: 30;
          opacity: 1;
          background: #14b000;
          transform: translate(0, 0) scale(1);
          box-shadow: 0 24px 50px rgba(0, 255, 70, 0.18);
        }

        /* First card behind */
        .deck-card-stacked.behind-1 {
          z-index: 20;
          opacity: 0.5;
          background: #0d7f00;
          transform: translate(24px, -28px) scale(0.98);
          pointer-events: none;
        }

        /* Second card behind */
        .deck-card-stacked.behind-2 {
          z-index: 10;
          opacity: 0.28;
          background: #075900;
          transform: translate(48px, -56px) scale(0.96);
          pointer-events: none;
        }

        .square-icon-box {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.22);
          border-radius: 8px;
        }

        .card-icon {
          color: #ffffff;
        }

        .deck-card-title {
          font-size: 0.98rem;
          line-height: 1.4;
          font-weight: 700;
          margin-top: 1.15rem;
          margin-bottom: 0.8rem;
          font-family: var(--font-subheader);
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #ffffff !important;
        }

        .deck-card-desc {
          font-size: 0.76rem;
          line-height: 1.55;
          color: rgba(255, 255, 255, 0.82) !important;
          margin-bottom: 1.4rem;
          max-width: 360px;
        }

        .deck-card-line {
          height: 1px;
          width: 100%;
          background: rgba(255, 255, 255, 0.28) !important;
          margin-bottom: 1rem;
        }

        .deck-card-footer {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-subheader);
          font-size: 0.72rem;
          color: rgba(255, 255, 255, 0.9);
          letter-spacing: 0.06em;
        }

        .metric-item.bold {
          font-weight: 800;
          color: #ffffff;
        }

        .metric-item.muted {
          opacity: 0.6;
          margin: 0 0.15rem;
        }

        /* Pagination */
        .deck-pagination-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 12px;
        }

        .deck-dot {
          width: 9px;
          height: 9px;
          border-radius: 50px;
          background: rgba(255, 255, 255, 0.22);
          cursor: pointer;
          transition: all 300ms ease;
        }

        .deck-dot.active {
          width: 30px;
          background: #00f06a;
        }

        /* Right content */
        .latency-text-col {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .latency-headline {
          font-size: clamp(1.8rem, 3vw, 3.4rem);
          line-height: 1.25;
          margin-bottom: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .latency-headline span {
          color: var(--color-green);
        }

        .latency-body {
          color: var(--text-secondary);
          font-size: 0.8rem;
          line-height: 1.75;
          max-width: 420px;
        }

        @media (max-width: 960px) {
          .latency-section {
            padding: 90px 0;
          }

          .latency-inner {
            grid-template-columns: 1fr;
            gap: 4rem;
          }

          .latency-text-col {
            text-align: center;
            align-items: center;
          }

          .latency-body {
            max-width: 600px;
          }
        }

        @media (max-width: 600px) {
          .latency-section {
            padding: 70px 0;
          }

          .stacked-deck-container {
            width: 100%;
            height: 310px;
          }

          .deck-card-stacked {
            min-height: 270px;
            padding: 1.6rem 1.4rem;
            border-radius: 18px;
          }

          .deck-card-stacked.behind-1 {
            transform: translate(14px, -18px) scale(0.98);
          }

          .deck-card-stacked.behind-2 {
            transform: translate(28px, -36px) scale(0.96);
          }

          .deck-card-title {
            font-size: 0.82rem;
          }

          .deck-card-desc {
            font-size: 0.7rem;
          }

          .deck-card-footer {
            font-size: 0.64rem;
          }

          .latency-headline {
            font-size: 2rem;
          }
        }
      `}</style>
    </section>
  );
}