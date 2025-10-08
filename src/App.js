import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import TerminalSection from './components/TerminalSection';
import ParticlesBackground from './components/ParticlesBackground';
import ScrollProgress from './components/ScrollProgress';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <ParticlesBackground />
        <ScrollProgress />
        <Navbar />
        
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <About />
              <Skills />
              <TerminalSection />
              <Projects />
              <Experience />
              <Contact />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;