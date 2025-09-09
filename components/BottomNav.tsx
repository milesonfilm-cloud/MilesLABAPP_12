import React from 'react';
import { NavLink } from 'react-router-dom';
import { Icon } from './Icon';

const links = [
  { to: '/home', label: 'Home', icon: 'home' },
  { to: '/develop', label: 'Recipes', icon: 'book-open' },
  { to: '/learn', label: 'Learn', icon: 'bulb' },
  { to: '/tools', label: 'Tools', icon: 'wrench' },
  { to: '/community', label: 'Community', icon: 'users' },
  { to: '/safety', label: 'Safety', icon: 'shield' },
];

const BottomNav: React.FC = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }): string =>
    `flex flex-col items-center justify-center gap-1 transition-colors duration-200 ${
      isActive ? 'text-dark-text' : 'text-muted-text hover:text-dark-text'
    }`;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-card-bg/80 backdrop-blur-sm process-page-footer-safe border-t border-gray-200/80">
      <div className="container mx-auto flex justify-around items-center h-20 px-4">
        {links.map(link => (
          <NavLink key={link.to} to={link.to} className={navLinkClass}>
            <Icon name={link.icon} className="w-6 h-6" />
            <span className="text-xs font-medium">{link.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;