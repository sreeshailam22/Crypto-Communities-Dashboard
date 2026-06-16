import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Solutions from './components/Solutions';
import Ecosystem from './components/Ecosystem';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Header />
      <main style={{ flex: 1 }}>
        <Hero />
        <Features />
        <Solutions />
        <Ecosystem />
      </main>
      <Footer />
    </div>
  );
}

export default App;
