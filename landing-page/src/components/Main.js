import React from 'react';
import Hero from './Hero';
import About from './About';
import HowItWorks from './HowItWorks';
import Features from './Features';
import Visual from './Visual';
import Predict from './Predict';
import Developer from './Developer';
import './Main.css';

// Main component acts as the primary content wrapper for the landing page.
// It groups all sections in order and applies the main layout container.

function Main() {
  return (
    <main className="main">

      {/* ── Hero Section ── */}
      <section id="hero-section">
        <Hero />
      </section>

      {/* ── About Section ── */}
      <section id="about">
        <About />
      </section>

      {/* ── How It Works Section ── */}
      <section id="how-it-works">
        <HowItWorks />
      </section>

      {/* ── Features Section ── */}
      <section id="features">
        <Features />
      </section>

      {/* ── Visual / Preview Section ── */}
      <section id="visual">
        <Visual />
      </section>

      {/* ── Predict / Live Demo Section ── */}
      <section id="predict">
        <Predict />
      </section>

      {/* ── Developer Section ── */}
      <section id="developer">
        <Developer />
      </section>

    </main>
  );
}

export default Main;
