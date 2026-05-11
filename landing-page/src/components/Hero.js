import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section id="hero-section" className="hero">
      {/* Background blobs */}
      <div className="hero-blob hero-blob--1" />
      <div className="hero-blob hero-blob--2" />

      <div className="hero-content">
        <div className="hero-badge">🔍 AI-Powered Image Classification</div>

        <h1 className="hero-title">
          Identify Anything<br />
          <span className="gradient-text">In Any Image</span>
        </h1>

        <p className="hero-tagline">
          VisioNet uses a pre-trained ResNet-50 deep learning model to instantly
          classify uploaded images into 1000 categories — with top-5 predictions
          and confidence scores you can trust.
        </p>

        <div className="hero-actions">
          <a href="#predict" className="btn btn-primary">Upload an Image</a>
          <a href="#about" className="btn btn-ghost">Learn More</a>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-value">1000</span>
            <span className="stat-label">Object Classes</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-value">Top-5</span>
            <span className="stat-label">Predictions</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-value">ResNet-50</span>
            <span className="stat-label">ML Model</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
