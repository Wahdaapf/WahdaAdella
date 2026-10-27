import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PagePointerNav from './components/PagePointerNav';

export default function App() {
  return (
    <div className="min-h-screen bg-[#edf3f0] text-slate-800 flex flex-col font-sans selection:bg-[#729188]/30 selection:text-slate-900">
      <Navbar />
      <PagePointerNav />
      <main className="flex-1">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
