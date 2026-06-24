import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LatencySection from './components/LatencySection';
import Capabilities from './components/Capabilities';
import ScaleSection from './components/ScaleSection';
import TargetAudience from './components/TargetAudience';
import Footer from './components/Footer';

function App() {
  return (
    <div className="glow-wrapper">
      <Header />
      <main>
        <Hero />
        <LatencySection />
        <Capabilities />
        <ScaleSection />
        <TargetAudience />
      </main>
      <Footer />
    </div>
  );
}

export default App;
