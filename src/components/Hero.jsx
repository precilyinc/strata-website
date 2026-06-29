import React from 'react';

export default function Hero() {
  return (
    <section className="hero-section">
      {/* Glow Orbs */}

      {/* Grid overlay */}


      <div className="container hero-container">
        {/* LEFT — Text */}
        <div className="hero-text">
          {/* Pill */}
          <div className="hero-pill">
            <span className="pill-dot" />
            <span>AI Native</span>
            <span className="pill-dot" />
            <span>Built For Indian Market</span>
            <span className="pill-dot" />
            <span>Technology platform</span>
          </div>

          {/* Heading */}
          <h1 className="hero-heading">
            Your <br className="desktop-br" />
            investment <br className="desktop-br" />
            strategy is <br className="desktop-br" />
            <span className="hero-heading-accent">bleeding <br className="desktop-br" /> alpha</span>
          </h1>

          {/* Sub */}
          <p className="hero-sub">
            Strata is an AI-native trading technology platform. Just define your trading strategy, and the platform will create intelligent agents handle the rest. Built for active traders, investment professionals, and investors who want machine-grade speed, institutional-level analytics, and a single intelligent dashboard that brings everything into focus.
          </p>
        </div>

        {/* RIGHT — Dashboard Image */}
        <div className="hero-dashboard">
          <img src="/Dashboard.svg" alt="Strata Dashboard" className="dashboard-image" />
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          padding-top: 120px;
          padding-bottom: 80px;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          background: var(--bg-primary);
        }

        .hero-grid-overlay {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px);
          background-size: 60px 60px;
          mask-image: radial-gradient(ellipse 70% 60% at 60% 40%, black 30%, transparent 100%);
          pointer-events: none;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 10;
        }

        /* Pill */
        .hero-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          border: 1px solid rgba(13, 242, 95, 0.25);
          background: rgba(13, 242, 95, 0.05);
          color: var(--color-green);
          font-family: var(--font-subheader);
          font-weight: 700;
          font-size: 0.65rem;
          letter-spacing: 0.08em;
          padding: 0.5rem 1.1rem;
          border-radius: 100px;
          margin-bottom: 2.25rem;
        }
        .pill-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--color-green);
          box-shadow: 0 0 6px var(--color-green);
          flex-shrink: 0;
        }

        /* Heading */
        .hero-heading {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 6vw, 4.9rem);
          font-weight: 800;
          line-height: 0.92;
          letter-spacing: -0.03em;
          color: #fff;
          margin-bottom: 2rem;
          max-width: 100%;
        }
        .hero-heading-accent {
          display: inline;
          background: linear-gradient(135deg, #00d4ff 0%, #009ce4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Sub */
        .hero-sub {
          color: var(--text-secondary);
          font-size: 0.75rem;
          line-height: 1.75;
          max-width: 580px;
          margin-bottom: 0;
        }

        /* ===== DASHBOARD ===== */
        .hero-dashboard {
          position: relative;
          animation: float-up 6s ease-in-out infinite;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-dashboard::before {
          content: '';
          position: absolute;
          width: 90%;
          height: 90%;
          background: #005CDE;
          filter: blur(120px);
          opacity: 0.55;
          pointer-events: none;
          z-index: -1;
          border-radius: 50%;
        }

        .dashboard-image {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 12px;
          box-shadow: 
            0 25px 50px -12px rgba(0, 0, 0, 0.5), 
            0 0 60px rgba(0, 119, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .dashboard-image:hover {
          transform: scale(1.01);
          box-shadow: 
            0 30px 60px -10px rgba(0, 0, 0, 0.6), 
            0 0 80px rgba(0, 119, 255, 0.12);
        }

        .desktop-br {
          display: block;
        }

        @media (max-width: 900px) {
          .desktop-br {
            display: none;
          }
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
          .hero-dashboard {
            max-width: 720px;
            margin: 0 auto;
            width: 100%;
          }
          .hero-text {
            text-align: center;
          }
          .hero-pill {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.6rem;
            border: none;
            background: none;
            padding: 0;
            border-radius: 0;
            margin-left: auto;
            margin-right: auto;
            max-width: 100%;
          }
          .hero-pill span:not(.pill-dot) {
            border: 1px solid rgba(13, 242, 95, 0.25);
            background: rgba(13, 242, 95, 0.05);
            padding: 0.4rem 0.8rem;
            border-radius: 100px;
          }
          .pill-dot {
            display: none;
          }
          .hero-sub { margin-left: auto; margin-right: auto; }
        }
      `}</style>
    </section>
  );
}
