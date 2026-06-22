import React from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { CommandCenter } from './components/CommandCenter';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { LearningJourney } from './components/LearningJourney';
import { Contact } from './components/Contact';
import { AnimatedGrid } from './components/ui/AnimatedGrid';
import { MouseGlow } from './components/MouseGlow';

const App: React.FC = () => {
  return (
    <div className="relative bg-background min-h-screen text-text-primary selection:bg-accent/30">
      <MouseGlow />
      <AnimatedGrid />
      
      {/* Navigation - simplified for this implementation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b-0 border-white/5 bg-background/50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold font-mono tracking-tighter">H<span className="text-accent">.</span></span>
          <div className="hidden md:flex gap-6 text-sm font-medium text-text-secondary">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#command-center" className="hover:text-white transition-colors">Command Center</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <CommandCenter />
        <Projects />
        <Experience />
        <LearningJourney />
        <Contact />
      </main>

      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-sm text-text-secondary">
        <p>Designed & Built by Haaroon</p>
        <p className="mt-1 font-mono text-xs opacity-50">AI Engineer | Machine Learning Engineer | Full Stack Developer</p>
      </footer>
    </div>
  );
};

export default App;
