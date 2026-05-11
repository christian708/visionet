import React from 'react';
import './Header.css';

const navLinks = [
  { label: 'About',        href: '#about' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features',     href: '#features' },
  { label: 'Try Demo',     href: '#predict' },
  { label: 'Developer',    href: '#developer' },
];

function Header() {
  return (
    <header className="header">
      <div className="header-inner">

        {/* ── Brand ── */}
        <a href="#hero-section" className="header-brand">
          <span className="header-brand-icon">🔍</span>
          <span className="header-brand-name">VisioNet</span>
        </a>

        {/* ── Nav Links ── */}
        <nav className="header-nav">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="header-nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* ── CTA ── */}
        <div className="header-actions">
          <span className="header-badge">
            <span className="header-badge-dot" />
            Live Demo
          </span>
          <button className="header-btn">Try It Now</button>
        </div>

      </div>
    </header>
  );
}

export default Header;
