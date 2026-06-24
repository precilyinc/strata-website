import React, { useState, useEffect } from 'react';

const audiences = [
  { name: 'Investment Teams', color: 'var(--color-green)' },
  { name: 'Quant and research teams', color: 'var(--color-blue)' },
  { name: 'F&O traders', color: 'var(--color-green)' },
  { name: 'Fintech product teams', color: 'var(--color-blue)' },
  { name: 'IR and investor-targeting teams', color: 'var(--color-green)' },
  { name: 'Market intelligence teams', color: 'var(--color-blue)' },
];

const tableRows = [
  { label: 'Price', starter: 'Free 30 Days', pro: '₹2,499/mo', team: '₹7,799/mo' },
  { label: 'Broker Connections', starter: '1', pro: '3', team: 'Unlimited' },
  { label: 'Active Strategies', starter: '1', pro: '10', team: 'Unlimited' },
  { label: 'Backtesting', starter: '3yrs', pro: '10yrs', team: '15yrs' },
  { label: 'AI Portfolio Summary', starter: 'nil', pro: 'Weekly', team: 'Daily' },
  { label: 'White-Labeled Dashboard', starter: 'nil', pro: 'nil', team: 'Yes' },
  { label: 'API Access', starter: 'nil', pro: 'Yes', team: 'Yes' },
];

const plans = ['STARTER', 'PRO', 'TEAM'];

export default function TargetAudience() {
  const [activeAudienceIdx, setActiveAudienceIdx] = useState(0);
  const accentColor = audiences[activeAudienceIdx].color;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAudienceIdx((prev) => (prev + 1) % audiences.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="pricing" className="pricing-section">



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

        {/* Pricing Layout */}
        <div className="pricing-layout">
          {/* Left copy */}
          <div className="pricing-copy">
            <div className="pricing-tag">
              <span className="pricing-tag-line" />
              <span>05 &nbsp;&nbsp;/&nbsp;&nbsp; PRICING</span>
            </div>
            <h3 className="pricing-headline">
              Start free.<br />
              Scale when<br />
              it is working
            </h3>
            <p className="pricing-sub">
              Three plans &nbsp;•&nbsp; No per-seat madness &nbsp;•&nbsp; Cancel anytime
            </p>
          </div>

          {/* Right table */}
          <div className="pricing-table-wrap">
            {/* Plan headers */}
            <div className="pt-header-row">
              <div className="pt-label-cell" />
              {plans.map((plan, pi) => (
                <div key={pi} className="pt-plan-head">
                  <span className="plan-name">{plan}</span>
                </div>
              ))}
            </div>

            {/* Rows */}
            {tableRows.map((row, ri) => (
              <div key={ri} className={`pt-row ${ri === tableRows.length - 1 ? 'last' : ''}`}>
                <div className="pt-label-cell">{row.label}</div>
                <div className="pt-val-cell">{row.starter}</div>
                <div className="pt-val-cell">{row.pro}</div>
                <div className="pt-val-cell">{row.team}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .pricing-section {
          padding: 130px 0 100px;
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
          margin-bottom: 4.5rem;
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

        /* Layout */
        .pricing-layout {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 5rem;
          align-items: flex-start;
        }
        .pricing-copy {
          position: sticky;
          top: 100px;
        }
        .pricing-tag {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-family: var(--font-subheader);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-bottom: 2.5rem;
        }
        .pricing-tag-line {
          width: 30px;
          height: 1px;
          background: var(--text-muted);
        }
        .pricing-headline {
          font-family: var(--font-subheader);
          font-size: clamp(2.2rem, 4vw, 3.5rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
          margin-bottom: 2rem;
          color: #fff;
          text-transform: none;
        }
        .pricing-sub {
          font-family: var(--font-subheader);
          font-size: 0.78rem;
          color: var(--text-muted);
          letter-spacing: 0.05em;
          margin-bottom: 0;
        }

        /* Table */
        .pricing-table-wrap {
          padding: 0;
          overflow: hidden;
        }

        .pt-header-row {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 1.5rem 0;
        }
        .pt-plan-head {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .plan-name {
          font-family: var(--font-subheader);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: #fff;
          text-transform: uppercase;
        }

        .pt-row {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 0;
        }
        .pt-row.last {
          border-bottom: none;
        }
        .pt-label-cell {
          font-size: 0.88rem;
          font-family: var(--font-subheader);
          font-weight: 500;
          color: rgba(255, 255, 255, 0.4);
          padding: 1.25rem 0;
          display: flex;
          align-items: center;
        }
        .pt-val-cell {
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-subheader);
          font-size: 0.88rem;
          font-weight: 500;
          color: #fff;
          padding: 1.25rem 0;
        }

        @media (max-width: 1000px) {
          .pricing-layout {
            grid-template-columns: 1fr;
            gap: 3.5rem;
          }
          .pricing-copy { position: static; }
        }
        @media (max-width: 700px) {
          .pt-header-row, .pt-row {
            grid-template-columns: 1.2fr repeat(3, 0.8fr);
            padding-left: 0;
            padding-right: 0;
          }
          .pt-label-cell, .pt-val-cell {
            font-size: 0.75rem;
          }
        }
      `}</style>
    </section>
  );
}
