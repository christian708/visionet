import React from 'react';
import './Features.css';

const features = [
  {
    icon: '⚡',
    title: 'Fast Inference',
    desc: 'Get classification results in milliseconds. ResNet-50 is optimized for speed and runs efficiently on CPU and GPU.',
    color: '#f59e0b',
  },
  {
    icon: '🎯',
    title: '1000 Object Classes',
    desc: 'Recognizes animals, vehicles, food, furniture, plants, and hundreds more categories from the ImageNet dataset.',
    color: '#10b981',
  },
  {
    icon: '📊',
    title: 'Top-5 Predictions',
    desc: 'Returns the five most likely classifications with individual confidence scores so you see the full probability distribution.',
    color: '#7c3aed',
  },
  {
    icon: '🖼️',
    title: 'Drag & Drop Upload',
    desc: 'Intuitive image upload interface with drag-and-drop support, live preview, and file size display.',
    color: '#2563eb',
  },
  {
    icon: '🧠',
    title: 'Deep Residual Network',
    desc: 'Powered by ResNet-50 — a 50-layer CNN with skip connections that solve the vanishing gradient problem for deep networks.',
    color: '#ec4899',
  },
  {
    icon: '🔌',
    title: 'REST API Ready',
    desc: 'Clean FastAPI backend with a documented POST /predict endpoint accepting multipart image uploads, ready for integration.',
    color: '#0891b2',
  },
];

function Features() {
  return (
    <section id="features" className="features-wrapper">
      <div className="section-divider" />
      <div className="section features">
        <div className="features-header">
          <p className="section-label">Features</p>
          <h2 className="section-title">Everything You Need</h2>
          <p className="section-subtitle">
            Built with performance, accuracy, and developer experience in mind.
          </p>
        </div>

        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card card" key={f.title}>
              <div
                className="feature-icon"
                style={{ background: `${f.color}18`, border: `1px solid ${f.color}33` }}
              >
                {f.icon}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
