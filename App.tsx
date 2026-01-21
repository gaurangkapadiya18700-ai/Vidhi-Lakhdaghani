
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import VideoShowcase from './components/VideoShowcase';
import Process from './components/Process';
import Comparison from './components/Comparison';
import Testimonials from './components/Testimonials';
import FounderNote from './components/FounderNote';
import FAQ from './components/FAQ';
import Locations from './components/Locations';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-amber-100 selection:text-amber-900">
      <Header />
      <main>
        <Hero />
        <Features />
        <VideoShowcase />
        <Process />
        <Comparison />
        <Testimonials />
        <FounderNote />
        <FAQ />
        <Locations />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
