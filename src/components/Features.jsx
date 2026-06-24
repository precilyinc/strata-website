import React from 'react';
import { Zap, Shield, Eye, Cpu } from 'lucide-react';

export default function Features() {
  const featuresList = [
    {
      icon: <Zap size={24} className="feat-icon text-cyan" />,
      title: "Sub-millisecond execution",
      desc: "Built on Rust and optimized for raw execution speed. Route orders to major exchanges with ultra-low latency profiles."
    },
    {
      icon: <Shield size={24} className="feat-icon text-green" />,
      title: "99.99% Uptime SLA",
      desc: "Deploy with absolute confidence. Our globally distributed replication layer guarantees high availability and zero downtime."
    },
    {
      icon: <Eye size={24} className="feat-icon text-cyan" />,
      title: "Active monitoring & alerting",
      desc: "Track strategy telemetry in real-time. Automatically dispatch alerts via Discord, Slack, Telegram, or custom webhook targets."
    },
    {
      icon: <Cpu size={24} className="feat-icon text-green" />,
      title: "Research to production",
      desc: "Formulate models in Python, transition to JS or Rust for execution. Seamless deployment without rewriting your analysis stack."
    }
  ];

  return (
    <section id="developers" className="features-section" style={{ padding: '100px 0', background: 'var(--bg-primary)', position: 'relative' }}>
      
      

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-subtitle" style={{ color: 'var(--color-blue)', fontWeight: 700, letterSpacing: '0.1em', fontSize: '0.85rem', display: 'block', marginBottom: '1rem' }}>
            CORE INFRASTRUCTURE
          </span>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>
            Engineered for quantitative excellence
          </h2>
        </div>

        <div className="features-grid">
          {featuresList.map((feat, idx) => (
            <div key={idx} className="glass-card feature-card">
              <div className="icon-wrapper">
                {feat.icon}
              </div>
              <h3 className="feat-title">{feat.title}</h3>
              <p className="feat-desc">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .feature-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .feature-card:hover {
          border-color: rgba(0, 163, 255, 0.2);
          transform: translateY(-4px);
        }

        .icon-wrapper {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          width: 50px;
          height: 50px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0.5rem;
        }

        .feat-icon.text-cyan {
          color: var(--color-blue);
          filter: drop-shadow(0 0 4px rgba(0, 163, 255, 0.4));
        }

        .feat-icon.text-green {
          color: var(--color-green);
          filter: drop-shadow(0 0 4px rgba(13, 242, 95, 0.4));
        }

        .feat-title {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .feat-desc {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
