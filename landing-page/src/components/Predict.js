import React, { useState, useRef } from 'react';
import './Predict.css';

const API_URL = 'http://127.0.0.1:8000/predict';

function Predict() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview]           = useState(null);
  const [loading, setLoading]           = useState(false);
  const [result, setResult]             = useState(null);
  const [error, setError]               = useState(null);
  const [dragOver, setDragOver]         = useState(false);
  const fileInputRef                    = useRef(null);

  // ── Handle file selection ──────────────────────────────────────────────────
  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) {
      setError('Please select a valid image file (JPG, PNG, WEBP).');
      return;
    }
    setSelectedFile(file);
    setResult(null);
    setError(null);

    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  };

  // ── Drag & drop handlers ───────────────────────────────────────────────────
  const onDragOver  = (e) => { e.preventDefault(); setDragOver(true);  };
  const onDragLeave = ()  => setDragOver(false);
  const onDrop      = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  // ── Send image to FastAPI backend ──────────────────────────────────────────
  const predict = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch(API_URL, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.detail || `Server error: ${response.status}`);
      }

      const data = await response.json();
      setResult(data);

    } catch (err) {
      if (err.message.includes('Failed to fetch')) {
        setError('Cannot connect to the backend. Make sure the FastAPI server is running on http://127.0.0.1:8000');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Reset ──────────────────────────────────────────────────────────────────
  const reset = () => {
    setSelectedFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section id="predict" className="predict-wrapper">
      <div className="section-divider" />
      <div className="section predict">

        {/* Header */}
        <div className="predict-header">
          <p className="section-label">Live Demo</p>
          <h2 className="section-title">Try VisioNet</h2>
          <p className="section-subtitle">
            Upload any image and our ResNet-50 model will identify what's in it —
            returning the top-5 predictions with confidence scores.
          </p>
        </div>

        <div className="predict-layout">

          {/* ── Left: Upload panel ── */}
          <div className="predict-upload-panel">

            {/* Drop zone */}
            <div
              className={`drop-zone ${dragOver ? 'drag-over' : ''} ${preview ? 'has-preview' : ''}`}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onClick={() => fileInputRef.current.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => handleFile(e.target.files[0])}
              />

              {preview ? (
                <img src={preview} alt="Preview" className="preview-img" />
              ) : (
                <div className="drop-placeholder">
                  <span className="drop-icon">🖼️</span>
                  <p className="drop-text">Drag & drop an image here</p>
                  <p className="drop-subtext">or click to browse</p>
                  <p className="drop-formats">JPG · PNG · WEBP · BMP</p>
                </div>
              )}
            </div>

            {/* File info */}
            {selectedFile && (
              <div className="file-info">
                <span className="file-name">📁 {selectedFile.name}</span>
                <span className="file-size">{(selectedFile.size / 1024).toFixed(1)} KB</span>
              </div>
            )}

            {/* Action buttons */}
            <div className="predict-actions">
              <button
                className="btn-predict"
                onClick={predict}
                disabled={!selectedFile || loading}
              >
                {loading ? (
                  <>
                    <span className="btn-spinner" />
                    Classifying...
                  </>
                ) : (
                  '🔍 Classify Image'
                )}
              </button>

              {(preview || result) && (
                <button className="btn-reset" onClick={reset}>
                  ✕ Reset
                </button>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className="predict-error">
                ⚠️ {error}
              </div>
            )}
          </div>

          {/* ── Right: Results panel ── */}
          <div className="predict-results-panel">
            {!result && !loading && (
              <div className="results-placeholder">
                <span className="results-placeholder-icon">📊</span>
                <p>Results will appear here after classification</p>
              </div>
            )}

            {loading && (
              <div className="results-placeholder">
                <span className="results-placeholder-icon">⏳</span>
                <p>Running inference...</p>
              </div>
            )}

            {result && (
              <div className="results-box">

                {/* Meta info */}
                <div className="results-meta">
                  <span className="meta-pill">📁 {result.filename}</span>
                  <span className="meta-pill">📐 {result.image_size}</span>
                  <span className="meta-pill">🤖 ResNet-50</span>
                </div>

                <p className="results-title">Top-5 Predictions</p>

                {/* Prediction bars */}
                {result.top_predictions.map((pred) => (
                  <div className="pred-row" key={pred.rank}>

                    <div className={`pred-rank ${pred.rank === 1 ? 'rank-top' : ''}`}>
                      {pred.rank}
                    </div>

                    <div className="pred-info">
                      <div className="pred-label">
                        {pred.label.replace(/_/g, ' ')}
                      </div>
                      <div className="pred-bar-track">
                        <div
                          className={`pred-bar-fill ${pred.rank === 1 ? 'fill-top' : ''}`}
                          style={{ width: `${Math.min(pred.confidence_pct, 100)}%` }}
                        />
                      </div>
                    </div>

                    <div className={`pred-score ${pred.rank === 1 ? 'score-top' : ''}`}>
                      {pred.confidence_pct}%
                    </div>

                  </div>
                ))}

                {/* Top prediction highlight */}
                <div className="top-result-card">
                  <span className="top-result-emoji">✅</span>
                  <div>
                    <p className="top-result-label">
                      {result.top_predictions[0].label.replace(/_/g, ' ')}
                    </p>
                    <p className="top-result-conf">
                      {result.top_predictions[0].confidence_pct}% confidence
                    </p>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

export default Predict;
