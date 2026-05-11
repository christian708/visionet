import React from 'react';
import './Visual.css';

// Mock top-5 prediction data for the UI preview
const mockPredictions = [
  { rank: 1, label: 'golden retriever', confidence: 91.45, color: '#f59e0b' },
  { rank: 2, label: 'Labrador retriever', confidence: 5.32,  color: '#7c3aed' },
  { rank: 3, label: 'kuvasz',            confidence: 1.84,  color: '#7c3aed' },
  { rank: 4, label: 'clumber spaniel',   confidence: 0.72,  color: '#7c3aed' },
  { rank: 5, label: 'Sussex spaniel',    confidence: 0.41,  color: '#7c3aed' },
];

function Visual() {
  return (
    <section id="visual" className="visual-wrapper">
      <div className="section-divider" />
      <div className="section visual">
        <div className="visual-header">
          <p className="section-label">Preview</p>
          <h2 className="section-title">See It in Action</h2>
          <p className="section-subtitle">
            A clean, intuitive interface designed for fast and effortless image classification.
          </p>
        </div>

        <div className="visual-container">
          {/* Mock browser chrome */}
          <div className="browser-chrome">
            <div className="browser-dots">
              <span className="dot dot--red" />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
            </div>
            <div className="browser-url">localhost:3000 — VisioNet Image Classifier</div>
          </div>

          {/* Mock UI preview */}
          <div className="mock-ui">
            <div className="mock-header">
              <span className="mock-icon">🔍</span>
              <div>
                <div className="mock-title-bar" />
                <div className="mock-subtitle-bar" />
              </div>
            </div>

            {/* Mock image drop zone */}
            <div className="mock-dropzone">
              <span className="mock-dropzone-icon">🖼️</span>
              <div className="mock-dropzone-lines">
                <div className="mock-input-line mock-input-line--medium" />
                <div className="mock-input-line mock-input-line--short" />
              </div>
            </div>

            <div className="mock-button">🔍 Classify Image</div>

            {/* Mock top-5 results */}
            <div className="mock-results-label">Top-5 Predictions</div>
            {mockPredictions.map((p) => (
              <div className="mock-pred-row" key={p.rank}>
                <div className={`mock-pred-rank ${p.rank === 1 ? 'rank-top' : ''}`}>
                  {p.rank}
                </div>
                <div className="mock-pred-info">
                  <div className="mock-pred-name">{p.label}</div>
                  <div className="mock-bar-track">
                    <div
                      className={`mock-bar-fill ${p.rank === 1 ? 'bar-top' : ''}`}
                      style={{ width: `${p.confidence}%` }}
                    />
                  </div>
                </div>
                <div className={`mock-pred-score ${p.rank === 1 ? 'score-top' : ''}`}>
                  {p.confidence}%
                </div>
              </div>
            ))}
          </div>

          <p className="visual-caption">System Interface Preview — VisioNet Image Classification App</p>
        </div>

        {/* Workflow visualization */}
        <div className="workflow-viz">
          <p className="workflow-title">Model Workflow Visualization</p>
          <div className="workflow-flow">
            <div className="wf-node">
              <div className="wf-icon">🖼️</div>
              <span>Raw Image</span>
            </div>
            <div className="wf-connector"><div className="wf-line" /><span>resize</span></div>
            <div className="wf-node">
              <div className="wf-icon">✂️</div>
              <span>224×224</span>
            </div>
            <div className="wf-connector"><div className="wf-line" /><span>normalize</span></div>
            <div className="wf-node">
              <div className="wf-icon">🧠</div>
              <span>ResNet-50</span>
            </div>
            <div className="wf-connector"><div className="wf-line" /><span>softmax</span></div>
            <div className="wf-node wf-node--result">
              <div className="wf-icon">✅</div>
              <span>Top-5 Labels</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Visual;
