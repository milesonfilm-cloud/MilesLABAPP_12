import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Welcome from './pages/Welcome';
import DevelopmentGuide from './pages/DevelopmentGuide';
import RecipeCreator from './pages/RecipeCreator';
import Tools from './pages/Tools';
import Safety from './pages/Safety';
import Community from './pages/Community';
import DevelopmentProcess from './pages/DevelopmentProcess';
import BottomNav from './components/BottomNav';
import { RecipeProvider } from './contexts/RecipeContext';
import Learn from './pages/NegativePreview';

const AppContent: React.FC<{
  isDarkroomMode: boolean;
}> = ({ isDarkroomMode }) => {
  const location = useLocation();
  
  const isProcessPage = location.pathname.startsWith('/process/');
  const isWelcomePage = location.pathname === '/';
  const isHomePage = location.pathname === '/home';
  const isFullScreenPage = isProcessPage || isWelcomePage || isHomePage;

  const showHeader = !isFullScreenPage;
  const showNav = !isFullScreenPage;

  return (
    <div className={`min-h-screen flex flex-col bg-light-bg`}>
      {showHeader && (
        <Header />
      )}
      
      <main className={`flex-grow flex flex-col ${!isFullScreenPage ? 'container mx-auto px-4 sm:px-6 lg:px-8 main-content-safe' : ''}`}>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/home" element={<Home />} />
          <Route path="/develop" element={<DevelopmentGuide />} />
          <Route path="/create" element={<RecipeCreator />} />
          <Route path="/edit/:recipeId" element={<RecipeCreator />} />
          <Route path="/community" element={<Community />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/process/:recipeId" element={<DevelopmentProcess />} />
          <Route path="/learn" element={<Learn />} />
        </Routes>
      </main>
      
      {showNav && <BottomNav />}
    </div>
  );
};


const App: React.FC = () => {
  const [isDarkroomMode, setIsDarkroomMode] = useState(false);
  
  useEffect(() => {
    try {
      if (window.top && window.top.document) {
        window.top.document.title = 'MilesLAB';
      } else {
        document.title = 'MilesLAB';
      }
    } catch (e) {
      document.title = 'MilesLAB';
      console.warn("Could not set top-level document title due to security restrictions.");
    }
  }, []);

  const toggleDarkroomMode = () => {
    setIsDarkroomMode(prev => !prev);
  };

  useEffect(() => {
    if (isDarkroomMode) {
      document.body.classList.add('darkroom-mode');
    } else {
      document.body.classList.remove('darkroom-mode');
    }
    return () => {
      document.body.classList.remove('darkroom-mode');
    };
  }, [isDarkroomMode]);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => console.log('Service Worker registered with scope:', registration.scope))
        .catch(error => console.error('Service Worker registration failed:', error));
    }
  }, []);


  return (
    <RecipeProvider>
      <HashRouter>
        <AppContent 
           isDarkroomMode={isDarkroomMode} 
        />
      </HashRouter>
    </RecipeProvider>
  );
};

export default App;