import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import ProjectEstimator from './components/ProjectEstimator';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import ThemeSwitcher from './components/ThemeSwitcher';
import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="bg-page min-h-screen text-main selection:bg-brand selection:text-white transition-colors duration-500">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <ProjectEstimator />
          <Stats />
          <Portfolio />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <ChatWidget />
        <ThemeSwitcher />
      </div>
    </ThemeProvider>
  );
};

export default App;