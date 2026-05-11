import React from 'react';
import './Developer.css';

function Developer() {
  return (
    <section id="developer" className="dev-wrapper">
      <div className="section-divider" />
      <div className="section dev">
        <div className="dev-header">
          <p className="section-label">Developer</p>
          <h2 className="section-title">Meet the Developer</h2>
        </div>

        <div className="dev-card card">
          <div className="dev-avatar">
            <span>👨‍💻</span>
          </div>

          <div className="dev-info">
            <h3 className="dev-name">Christian Paul Cudal</h3>
            <p className="dev-course">BS Information Technology — 3</p>
            <p className="dev-bio">
              A student developer passionate about machine learning and web development.
              This project was built as a final laboratory activity demonstrating the
              integration of a pre-trained computer vision model with a modern web stack.
            </p>

            <div className="dev-meta">
              <div className="dev-meta-item">
                <span className="dev-meta-label">Project</span>
                <span className="dev-meta-value">VisioNet</span>
              </div>
              <div className="dev-meta-item">
                <span className="dev-meta-label">Technology</span>
                <span className="dev-meta-value">FastAPI + React + ResNet-50</span>
              </div>
              <div className="dev-meta-item">
                <span className="dev-meta-label">Year</span>
                <span className="dev-meta-value">2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Developer;
