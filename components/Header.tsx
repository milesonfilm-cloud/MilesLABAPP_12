import React, { useState, useEffect, useMemo } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Icon } from './Icon';

const lightColors = ['#85C1E9', '#F7DC6F', '#F1948A', '#7DCEA0', '#BB8FCE'];
const darkColors = ['#3498DB', '#8E44AD', '#C0392B', '#16A085', '#D4AC0D'];

const getRandomColors = (palette: string[]): [string, string] => {
    const shuffled = [...palette].sort(() => 0.5 - Math.random());
    return [shuffled[0], shuffled[1]];
};

export const MilesLogo: React.FC<{ className?: string }> = ({ className }) => {
  const { isDarkMode } = useTheme();
  
  const [shadowColors, setShadowColors] = useState<[string, string]>(() => {
    const initialTheme = localStorage.getItem('milesonfilm-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isInitiallyDark = initialTheme ? initialTheme === 'dark' : prefersDark;
    const palette = isInitiallyDark ? darkColors : lightColors;
    return getRandomColors(palette);
  });

  useEffect(() => {
    const palette = isDarkMode ? darkColors : lightColors;
    setShadowColors(getRandomColors(palette));
  }, [isDarkMode]);

  const logoStyle = useMemo(() => ({
    textShadow: `1px 1px ${shadowColors[0]}, 2px 2px ${shadowColors[1]}`
  }), [shadowColors]);

  return (
    <span className={`logo-retro-effect ${className}`} style={logoStyle}>
      MilesOnFilm
    </span>
  );
};

const Header: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { currentUser } = useAuth();

  return (
    <header className="bg-card-bg/80 dark:bg-dark-card/80 backdrop-blur-sm sticky top-0 z-20 header-safe border-b border-gray-200/80 dark:border-dark-border">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-20">
          <div className="absolute left-0 flex items-center">
            {currentUser && (
              <NavLink to="/profile" className="w-10 h-10 flex items-center justify-center rounded-full bg-light-bg/60 dark:bg-dark-card hover:bg-light-bg dark:hover:bg-dark-border active:scale-95 transition-all" aria-label="View Profile">
                {currentUser.profilePhoto ? (
                  <img src={currentUser.profilePhoto} alt="Profile" className="w-10 h-10 rounded-full object-cover" />
                ) : (
                  <Icon name="user" className="w-6 h-6 text-light-text dark:text-dark-text" />
                )}
              </NavLink>
            )}
          </div>
          
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <NavLink to="/home" className="flex items-center gap-2">
              <MilesLogo className="text-4xl" />
            </NavLink>
          </div>

          <div className="absolute right-0 flex items-center">
            <button
              onClick={toggleDarkMode}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-light-bg/60 dark:bg-dark-card hover:bg-light-bg dark:hover:bg-dark-border active:scale-95 transition-all"
              aria-label="Toggle dark mode"
            >
              <Icon name={isDarkMode ? 'sun' : 'moon'} className="w-6 h-6 text-light-text dark:text-dark-text" />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
