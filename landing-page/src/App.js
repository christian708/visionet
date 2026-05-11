import React from 'react';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import './App.css';

// App is the root component.
// It composes the three top-level layout pieces:
//   Header  — fixed navigation bar
//   Main    — all page sections (Hero, About, How It Works, Features, Visual, Developer)
//   Footer  — bottom copyright bar

function App() {
  return (
    <div className="app">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
