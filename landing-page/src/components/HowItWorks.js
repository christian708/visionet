import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    icon: '🖼️',
    title: 'Upload',
    subtitle: 'User Uploads an Image',
    desc: 'The user selects or drags and drops any image file (JPG, PNG, WEBP) into the upload area on the frontend.',
    color: '#7c3aed',
  },
  {
    number: '02',
    icon: '⚙️',
    title: 'Preprocess',
    subtitle: 'Resize, Crop & Normalize',
    desc: 'The image is resized to 256px, center-cropped to 224×224, and normalized using ImageNet mean and std values.',
    color: '#2563eb',
  },
  {
    number: '03',
    icon: '🧠',
    title: 'Inference',
    subtitle: 'ResNet-50 Prediction',
    desc: 'The preprocessed tensor is passed through the 50-layer ResNet model, producing logits across 1000 classes.',
    color: '#0891b2',
  },
  {
    number: '04',
    icon: '📊',
    title: 'Results',
    subtitle: 'Top-5 Predictions',
    desc: 'Softmax converts logits to probabilities. The top-5 classes and confidence scores are returned as JSON and displayed.',
    color: '#059669',
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="hiw-wrapper">
      <div className="section-divider" />
      <div className="section hiw">
        <div className="hiw-header">
          <p className="section-label">How It Works</p>
          <h2 className="section-title">From Image to Prediction</h2>
          <p className="section-subtitle">
            A four-step pipeline that takes a raw image and returns AI-powered
            classification results in milliseconds.
          </p>
        </div>

        <div className="hiw-steps">
          {steps.map((step, i) => (
            <React.Fragment key={step.number}>
              <div className="hiw-step card">
                <div className="hiw-step-number" style={{ color: step.color }}>
                  {step.number}
                </div>
                <div className="hiw-step-icon" style={{ background: `${step.color}22`, border: `1px solid ${step.color}44` }}>
                  {step.icon}
                </div>
                <h3 className="hiw-step-title">{step.title}</h3>
                <p className="hiw-step-subtitle" style={{ color: step.color }}>{step.subtitle}</p>
                <p className="hiw-step-desc">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hiw-arrow">→</div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Flow bar */}
        <div className="hiw-flow-bar">
          <span className="flow-pill">Image Upload</span>
          <span className="flow-line" />
          <span className="flow-pill">Preprocessing</span>
          <span className="flow-line" />
          <span className="flow-pill">ResNet-50 Inference</span>
          <span className="flow-line" />
          <span className="flow-pill">Softmax</span>
          <span className="flow-line" />
          <span className="flow-pill flow-pill--result">Top-5 Results</span>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
