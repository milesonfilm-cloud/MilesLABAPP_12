import React from 'react';
import { NavLink } from 'react-router-dom';
import { Icon } from './Icon';

const links = [
  { to: '/develop', label: 'Develop', icon: 'book-open' },
  { to: '/logbook', label: 'Logbook', icon: 'collection' },
  { to: '/community', label: 'Community', icon: 'users' },
  { to: '/marketplace', label: 'Marketplace', icon: 'shopping-cart' },
  { to: '/essentials', label: 'Essentials', icon: 'wrench' },
];

const BottomNav: React.FC = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }): string =>
    `flex flex-1 flex-col items-center justify-center gap-1 transition-colors duration-200 ${
      isActive ? 'text-light-text dark:text-dark-text' : 'text-muted-text dark:text-dark-muted-text hover:text-light-text dark:hover:text-dark-text'
    }`;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-card-bg/80 dark:bg-dark-card/80 backdrop-blur-sm process-page-footer-safe border-t border-gray-200/80 dark:border-dark-border">
      <div className="container mx-auto flex justify-around items-center h-20 px-2">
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