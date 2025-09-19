import React from 'react';
import Header from '../src/components/Header.jsx';
import Hero from '../src/components/Hero.jsx';
import About from '../src/components/About.jsx';
import Skills from '../src/components/Skills.jsx';
import Projects from '../src/components/Projects.jsx';
import Contact from "../src/components/Contact.jsx";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import AnimatedBackground from '../src/components/AnimatedBackground.jsx';
import { LanguageProvider } from '../src/contexts/LanguageContext.jsx';
import "./assets/styles/main.css"

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
        <AnimatedBackground />
        <LanguageSwitcher />
        <Header />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
    </LanguageProvider>
  );
}

export default App;