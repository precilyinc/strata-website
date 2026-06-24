import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';



export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#latency', label: 'THE PROBLEM' },
    { href: '#capabilities', label: 'CAPABILITIES' },
    { href: '#scale', label: 'WHY STRATA' },
    { href: '#pricing', label: 'PRICING' },
  ];

  return (
    <>
      <header className={`header-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-inner">
          {/* Logo */}
          <a href="#" className="header-logo" aria-label="Strata Home">
            <img src="/stratalogo.svg" alt="Strata Logo" className="logo-img" />
          </a>

          {/* Desktop Nav */}
          <nav className="desktop-nav">
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href} className="nav-link">{label}</a>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-inner">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      <style>{`
        .logo-img {
          height: 24px;
          display: block;
        }
        .header-nav {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          z-index: 200;
          transition: background 0.4s ease, height 0.4s ease, border-color 0.4s ease;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: var(--bg-primary);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }
        .header-nav.scrolled {
          background: rgba(2, 4, 10, 0.88);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          height: 68px;
          border-bottom-color: rgba(255, 255, 255, 0.05);
        }
        .header-inner {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
        }
        .header-logo {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          flex-shrink: 0;
          filter: drop-shadow(0 0 10px rgba(13, 242, 95, 0.25));
          transition: filter 0.3s ease;
        }
        .header-logo:hover {
          filter: drop-shadow(0 0 14px rgba(13, 242, 95, 0.45));
        }
        .desktop-nav {
          display: flex;
          gap: 2.75rem;
        }
        .nav-link {
          font-family: var(--font-subheader);
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--text-secondary);
          letter-spacing: 0.15em;
          text-transform: uppercase;
          transition: color 0.25s ease;
          position: relative;
          padding-bottom: 2px;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--color-green);
          transition: width 0.3s ease;
        }
        .nav-link:hover {
          color: #fff;
        }
        .nav-link:hover::after {
          width: 100%;
        }
        .header-cta {
          flex-shrink: 0;
        }
        .mobile-toggle {
          display: none;
          color: #fff;
          padding: 0.4rem;
        }

        /* Mobile Drawer */
        .mobile-drawer {
          position: fixed;
          top: 68px;
          left: 0;
          width: 100%;
          height: calc(100vh - 68px);
          background: rgba(2, 4, 10, 0.97);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border-top: 1px solid rgba(255,255,255,0.05);
          z-index: 199;
          transform: translateX(100%);
          transition: transform 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
          overflow: auto;
        }
        .mobile-drawer.open {
          transform: translateX(0);
        }
        .mobile-drawer-inner {
          display: flex;
          flex-direction: column;
          padding: 3rem 2rem;
          gap: 0.25rem;
        }
        .mobile-nav-link {
          font-family: var(--font-subheader);
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: var(--text-secondary);
          padding: 1rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.04);
          transition: color 0.25s ease;
        }
        .mobile-nav-link:hover {
          color: #fff;
        }

        @media (max-width: 900px) {
          .desktop-nav { display: none; }
          .header-cta { display: none; }
          .mobile-toggle { display: flex; }
        }
      `}</style>
    </>
  );
}
