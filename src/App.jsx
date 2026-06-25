import React, { Suspense, lazy } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';

const Experience = lazy(() => import('./components/Experience'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Achievements = lazy(() => import('./components/Achievements'));
const Education = lazy(() => import('./components/Education'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

const LazyFallback = () => (
  <div className="py-24 flex items-center justify-center bg-app-bg">
    <div className="w-8 h-8 border-4 border-brand-blue border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-app-bg text-app-fg theme-transition antialiased">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Suspense fallback={<LazyFallback />}>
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
