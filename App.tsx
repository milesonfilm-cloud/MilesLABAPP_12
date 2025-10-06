import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Welcome from './pages/Welcome';
import DevelopmentGuide from './pages/DevelopmentGuide';
import RecipeCreator from './pages/RecipeCreator';
import Essentials from './pages/Safety'; // Re-purposed for Essentials
import DevelopmentProcess from './pages/DevelopmentProcess';
import BottomNav from './components/BottomNav';
import { RecipeProvider } from './contexts/RecipeContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Logbook, { LogbookProvider } from './pages/NegativePreview'; // Re-purposed for Logbook
import Marketplace from './pages/Marketplace';
import Community from './pages/Community';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  if (!currentUser) {
    return <Navigate to="/welcome" replace />;
  }
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const location = useLocation();
  const { isDarkMode } = useTheme();
  const { currentUser } = useAuth();
  
  useEffect(() => {
    let color: string;
    if (isDarkMode) {
        switch (location.pathname) {
            case '/develop':      color = '#f87171'; break; // red-400
            case '/logbook':      color = '#facc15'; break; // yellow-400
            case '/community':    color = '#2dd4bf'; break; // teal-400
            case '/essentials':   color = '#38bdf8'; break; // sky-400
            case '/marketplace':  color = '#a78bfa'; break; // violet-400
            default:              color = '#EAEAEA'; // dark-text
        }
    } else {
        switch (location.pathname) {
            case '/develop':      color = '#ef4444'; break; // red-500
            case '/logbook':      color = '#eab308'; break; // yellow-500
            case '/community':    color = '#14b8a6'; break; // teal-500
            case '/essentials':   color = '#0ea5e9'; break; // sky-500
            case '/marketplace':  color = '#8b5cf6'; break; // violet-500
            default:              color = '#2C3E50'; // light-text
        }
    }
    document.documentElement.style.setProperty('--heading-color', color);
  }, [location.pathname, isDarkMode]);

  const isProcessPage = location.pathname.startsWith('/process/');
  const isAuthPage = ['/', '/welcome', '/login', '/register'].includes(location.pathname);
  const isHomePage = location.pathname === '/home';
  const isFullScreenPage = isProcessPage || isAuthPage || isHomePage;

  const showHeader = !isFullScreenPage && currentUser;
  const showNav = !isFullScreenPage && currentUser;

  return (
    <div className={`min-h-screen flex flex-col`}>
      {showHeader && <Header />}
      
      <main className={`flex-grow flex flex-col ${!isFullScreenPage ? 'container mx-auto px-4 sm:px-6 lg:px-8 main-content-safe' : ''}`}>
        <Routes>
          <Route path="/" element={currentUser ? <Navigate to="/home" /> : <Navigate to="/welcome" />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/develop" element={<ProtectedRoute><DevelopmentGuide /></ProtectedRoute>} />
          <Route path="/create" element={<ProtectedRoute><RecipeCreator /></ProtectedRoute>} />
          <Route path="/edit/:recipeId" element={<ProtectedRoute><RecipeCreator /></ProtectedRoute>} />
          <Route path="/essentials" element={<ProtectedRoute><Essentials /></ProtectedRoute>} />
          <Route path="/process/:recipeId" element={<ProtectedRoute><DevelopmentProcess /></ProtectedRoute>} />
          <Route path="/logbook" element={<ProtectedRoute><Logbook /></ProtectedRoute>} />
          <Route path="/marketplace" element={<ProtectedRoute><Marketplace /></ProtectedRoute>} />
          <Route path="/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Routes>
      </main>
      
      {showNav && <BottomNav />}
    </div>
  );
};


const App: React.FC = () => {
  useEffect(() => {
    try {
      if (window.top && window.top.document) {
        window.top.document.title = 'MilesOnFilm';
      } else {
        document.title = 'MilesOnFilm';
      }
    } catch (e) {
      document.title = 'MilesOnFilm';
      console.warn("Could not set top-level document title due to security restrictions.");
    }
  }, []);

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
          .then(registration => console.log('Service Worker registered with scope:', registration.scope))
          .catch(error => console.error('Service Worker registration failed:', error));
      });
    }
  }, []);


  return (
    <ThemeProvider>
      <AuthProvider>
        <RecipeProvider>
          <LogbookProvider>
            <HashRouter>
              <AppContent />
            </HashRouter>
          </LogbookProvider>
        </RecipeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
