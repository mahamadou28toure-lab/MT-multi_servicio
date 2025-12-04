import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import WelcomeScreen from './components/WelcomeScreen';
import Home from './pages/Home';
import Build from './pages/Build';
import Buy from './pages/Buy';
import Collaborate from './pages/Collaborate';
import HowItWorks from './pages/HowItWorks';
import Models from './pages/Models';
import Tracking from './pages/Tracking';
import About from './pages/About';
import Testimonials from './pages/Testimonials';
import { LanguageProvider } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  const [currentPath, setCurrentPath] = useState('/');
  const [darkMode, setDarkMode] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  // Handle Dark Mode Side Effects
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Handle Navigation
  const renderPage = () => {
    switch (currentPath) {
      case '/': return <Home onNavigate={setCurrentPath} />;
      case '/build': return <Build />;
      case '/buy': return <Buy />;
      case '/collaborate': return <Collaborate />;
      case '/how-it-works': return <HowItWorks />;
      case '/models': return <Models />;
      case '/tracking': return <Tracking />;
      case '/about': return <About />;
      case '/testimonials': return <Testimonials />;
      default: return <Home onNavigate={setCurrentPath} />;
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  if (showWelcome) {
    return <WelcomeScreen onStart={() => setShowWelcome(false)} />;
  }

  return (
    <div className="flex flex-col min-h-screen font-sans bg-softGray dark:bg-slate-900 transition-colors duration-200 animate-fadeIn">
      <Navbar 
        currentPath={currentPath} 
        onNavigate={setCurrentPath} 
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <ChatBot />
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;