import React from 'react';
import { NavLink } from 'react-router-dom';

export const MilesLogo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <span className={`logo-retro-effect ${className}`}>
      MilesLAB
    </span>
  );
};

const Header: React.FC = () => {
  return (
    <header className="bg-card-bg/80 backdrop-blur-sm sticky top-0 z-20 header-safe border-b border-gray-200/80">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-20">
          <NavLink to="/home" className="flex items-center gap-2">
            <MilesLogo className="text-4xl" />
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Header;