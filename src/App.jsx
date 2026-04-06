import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About'; // Add this
import Skills from './components/Skills'; // Add this
import Projects from './components/Projects'; // Add this
import Certifications from './components/Certifications';
import Resume from './components/Resume';
import Contact from './components/Contact';
import ScrollReveal from './components/ScrollReveal';

function App() {
  return (
    <div className="bg-[#030712] min-h-screen text-slate-300 selection:bg-indigo-500/30">
      {/* The Navbar stays fixed at the top */}
      <Navbar />
      
      <main>
        {/* This Hero component contains your Typewriter and Social Icons */}
        <Hero />
        <ScrollReveal>
          <About />
        </ScrollReveal>
        <ScrollReveal>
          <Skills />
        </ScrollReveal>
        <ScrollReveal>
          <Projects />
        </ScrollReveal>
        <ScrollReveal>
          <Certifications />
        </ScrollReveal>
        <ScrollReveal>
          <Resume />
        </ScrollReveal>
        <ScrollReveal>
          <Contact />
        </ScrollReveal>
      </main>
    </div>
  );
}

export default App;