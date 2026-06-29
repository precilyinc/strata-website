import React from 'react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        {/* Logo */}
        <a href="#" className="footer-logo" aria-label="Strata Home">
          <img src="/Frame 1430110011.svg" alt="Strata Logo" className="logo-img" />
        </a>

        {/* Copyright */}
        <span className="footer-copyright">
          © 2026 Strata Ventures LLP &nbsp;&nbsp;—&nbsp;&nbsp; All rights reserved
        </span>

        {/* Links */}
        <div className="footer-nav-links">
          <a href="#latency" className="footer-nav-link">THE PROBLEM</a>
          <a href="#capabilities" className="footer-nav-link">CAPABILITIES</a>
          <a href="#scale" className="footer-nav-link">WHY STRATA</a>
        </div>
      </div>

      <style>{`
        .site-footer {
          background: #000000;
          padding: 3.5rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin-top: 2rem;
        }

        .footer-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }

        .logo-img {
          height: 24px;
          display: block;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          filter: drop-shadow(0 0 10px rgba(13, 242, 95, 0.25));
          transition: filter 0.3s ease;
        }

        .footer-logo:hover {
          filter: drop-shadow(0 0 14px rgba(13, 242, 95, 0.45));
        }

        .footer-copyright {
          font-family: var(--font-subheader);
          font-size: 0.72rem;
          color: rgba(255, 255, 255, 0.4);
          letter-spacing: 0.05em;
          text-align: center;
        }

        .footer-nav-links {
          display: flex;
          gap: 2rem;
        }

        .footer-nav-link {
          font-family: var(--font-subheader);
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--text-secondary);
          letter-spacing: 0.15em;
          text-transform: uppercase;
          transition: color 0.25s ease;
        }

        .footer-nav-link:hover {
          color: #fff;
        }

        @media (max-width: 900px) {
          .footer-container {
            flex-direction: column;
            gap: 2rem;
            text-align: center;
          }
          .footer-nav-links {
            display: flex;
            flex-direction: row;
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.5rem;
          }
        }
      `}</style>
    </footer>
  );
}
