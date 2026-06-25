import React, { Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MouseSpotlight from './components/common/MouseSpotlight';

const Experience   = lazy(() => import('./components/Experience'));
const Skills       = lazy(() => import('./components/Skills'));
const Projects     = lazy(() => import('./components/Projects'));
const Achievements = lazy(() => import('./components/Achievements'));
const Education    = lazy(() => import('./components/Education'));
const Contact      = lazy(() => import('./components/Contact'));
const Footer       = lazy(() => import('./components/Footer'));

function SectionLoader() {
  return (
    <div className="py-28 flex items-center justify-center bg-canvas">
      <div className="flex gap-1.5">
        {[0, 0.15, 0.3].map((delay) => (
          <span
            key={delay}
            className="w-2 h-2 rounded-full bg-blue animate-bounce"
            style={{ animationDelay: `${delay}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      {/* Global mouse spotlight — sits above background, below content */}
      <MouseSpotlight />

      <div className="min-h-screen bg-canvas text-content antialiased relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Suspense fallback={<SectionLoader />}>
            <Experience />
            <Skills />
            <Projects />
            <Achievements />
            <Education />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </ThemeProvider>
  );
}

export default App;
