import React, { useState, useEffect } from 'react';

const audiences = [
  { name: 'Investment Teams', color: 'var(--color-green)' },
  { name: 'Quant and research teams', color: 'var(--color-blue)' },
  { name: 'F&O traders', color: 'var(--color-green)' },
  { name: 'Fintech product teams', color: 'var(--color-blue)' },
  { name: 'IR and investor-targeting teams', color: 'var(--color-green)' },
  { name: 'Market intelligence teams', color: 'var(--color-blue)' },
];

export default function TargetAudience() {
  const [activeAudienceIdx, setActiveAudienceIdx] = useState(0);
  const accentColor = audiences[activeAudienceIdx].color;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAudienceIdx((prev) => (prev + 1) % audiences.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="target-audience" className="target-audience-section">
      <div className="container">

        {/* Built For Banner */}
        <div className="built-for-row">
          <h2 className="built-for-title">
            <span className="built-for-prefix">BUILT FOR</span>
            <span className="built-for-separator">|</span>
            <span className="built-for-accent" style={{ color: accentColor }}>
              {audiences[activeAudienceIdx].name}
            </span>
          </h2>
        </div>

      </div>

      <style>{`
        .target-audience-section {
          padding: 80px 0 20px;
          background: var(--bg-primary);
          position: relative;
          overflow: hidden;
        }

        /* Built for banner */
        .built-for-row {
          background: #060606;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 4.5rem 2rem;
          margin-bottom: 2rem;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100vw;
          position: relative;
          left: 50%;
          right: 50%;
          margin-left: -50vw;
          margin-right: -50vw;
          box-sizing: border-box;
        }
        .built-for-title {
          font-family: var(--font-subheader);
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          font-weight: 700;
          letter-spacing: -0.01em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.2rem;
          color: #ffffff;
          margin: 0;
          line-height: 1.2;
          text-align: center;
        }
        .built-for-prefix {
          font-weight: 800;
          letter-spacing: 0.05em;
        }
        .built-for-separator {
          color: rgba(255, 255, 255, 0.15);
          font-weight: 300;
          font-size: 1.1em;
        }
        .built-for-accent {
          transition: color 0.4s ease;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .built-for-row {
            padding: 3rem 1.5rem;
          }
          .built-for-separator {
            display: none;
          }
          .built-for-title {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
}

