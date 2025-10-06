import React from 'react';
import { Icon } from '../components/Icon';

const Marketplace: React.FC = () => {
  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-display tracking-wider text-heading-color">Marketplace</h1>
        <p className="mt-2 text-muted-text dark:text-dark-muted-text">Buy, sell, and trade film gear.</p>
      </div>
      
      <div className="max-w-md mx-auto text-center py-16 bg-white/40 dark:bg-dark-card backdrop-blur-xl border border-white/20 dark:border-dark-border rounded-3xl">
        <Icon name="shopping-cart" className="w-16 h-16 text-muted-text dark:text-dark-muted-text mx-auto mb-4" />
        <h2 className="text-2xl font-semibold text-light-text dark:text-dark-text">Coming Soon!</h2>
        <p className="text-muted-text dark:text-dark-muted-text mt-2 px-4">
          We're building a dedicated space for the community to trade film cameras, lenses, and accessories. Stay tuned!
        </p>
      </div>
    </div>
  );
};

export default Marketplace;