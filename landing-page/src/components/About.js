import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about-wrapper">
      <div className="section-divider" />
      <div className="section about">
        <div className="about-grid">
          <div className="about-text">
            <p className="section-label">About the Project</p>
            <h2 className="section-title">What is VisioNet?</h2>
            <p className="about-desc">
              VisioNet is a web-based image classification application that uses a
              pre-trained deep learning model to identify objects, animals, scenes,
              and more from any uploaded image. Simply upload a photo and VisioNet
              returns the <strong>top-5 predicted categories</strong> along with
              confidence scores for each prediction.
            </p>
            <p className="about-desc">
              The system is powered by <strong>ResNet-50</strong> (Residual Network
              with 50 layers), a convolutional neural network pre-trained on the
              ImageNet dataset containing over 1.2 million images across
              <strong> 1000 object categories</strong>. It is one of the most
              widely used models in computer vision tasks.
            </p>

            <div className="about-tags">
              <span className="tag">Computer Vision</span>
              <span className="tag">Image Classification</span>
              <span className="tag">Convolutional Neural Network</span>
              <span className="tag">Multi-class Classification</span>
            </div>
          </div>

          <div className="about-info-cards">
            <div className="info-card card">
              <span className="info-icon">🤖</span>
              <div>
                <h4>Model Type</h4>
                <p>Convolutional Neural Network — ResNet-50 (50-layer deep residual network)</p>
              </div>
            </div>
            <div className="info-card card">
              <span className="info-icon">📊</span>
              <div>
                <h4>Training Dataset</h4>
                <p>ImageNet ILSVRC 2012 — 1.2M images, 1000 classes</p>
              </div>
            </div>
            <div className="info-card card">
              <span className="info-icon">⚡</span>
              <div>
                <h4>Framework</h4>
                <p>PyTorch + TorchVision + FastAPI + React</p>
              </div>
            </div>
            <div className="info-card card">
              <span className="info-icon">🎯</span>
              <div>
                <h4>Output</h4>
                <p>Top-5 class labels with confidence scores (softmax probabilities)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
