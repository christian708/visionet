import React from 'react';
import './Footer.css';

const navColumns = [
  {
    heading: 'Project',
    links: ['About', 'How It Works', 'Features', 'Demo'],
  },
  {
    heading: 'Technology',
    links: ['FastAPI', 'React JS', 'ResNet-50', 'PyTorch'],
  },
  {
    heading: 'Resources',
    links: ['GitHub Repo', 'README', 'API Docs', 'Video Demo'],
  },
];

const techBadges = [
  { icon: '⚡', label: 'FastAPI' },
  { icon: '⚛️', label: 'React' },
  { icon: '🧠', label: 'ResNet-50' },
  { icon: '🔥', label: 'PyTorch' },
  { icon: '🐍', label: 'Python' },
];

function Footer() {
  return (
    <footer className="footer">

      {/* ── Top divider glow ── */}
      <div className="footer-glow-line" />

      {/* ── Main footer body ── */}
      <div className="footer-body">

        {/* Brand column */}
        <div className="footer-brand-col">
          <div className="footer-brand">
            <span className="footer-brand-icon">🔍</span>
            <span className="footer-brand-name">VisioNet</span>
          </div>
          <p className="footer-brand-desc">
            An AI-powered image classification web application built with
            FastAPI, React, and ResNet-50. Submitted as a final laboratory
            project for Web Development with Machine Learning.
          </p>

          {/* Tech badges */}
          <div className="footer-badges">
            {techBadges.map((b) => (
              <span className="footer-badge" key={b.label}>
                {b.icon} {b.label}
              </span>
            ))}
          </div>
        </div>

        {/* Nav columns */}
        <div className="footer-nav-cols">
          {navColumns.map((col) => (
            <div className="footer-nav-col" key={col.heading}>
              <h4 className="footer-nav-heading">{col.heading}</h4>
              <ul className="footer-nav-list">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#hero-section" className="footer-nav-link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-inner">
          <p className="footer-copy">
            © 2026 <span className="footer-copy-brand">VisioNet</span> — ML Final Project. All rights reserved.
          </p>
          <div className="footer-bottom-right">
            <span className="footer-status">
              <span className="footer-status-dot" />
              All systems operational
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
