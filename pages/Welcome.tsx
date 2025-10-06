import React from 'react';
import { Link } from 'react-router-dom';
import { MilesLogo } from '../components/Header';
import { Icon } from '../components/Icon';

const Welcome: React.FC = () => {
  return (
    <div className="w-screen h-screen flex flex-col items-center justify-between text-center p-8 bg-light-bg dark:bg-dark-bg">
      <div className="w-full max-w-md flex-shrink-0 pt-8">
        <Icon name="logo-graphic" className="w-16 h-16 text-accent dark:text-dark-accent mx-auto mb-4" />
        <MilesLogo className="text-7xl" />
        <p className="mt-2 text-muted-text dark:text-dark-muted-text">Your Modern Analog Companion</p>
      </div>
      
      <div className="flex-grow flex items-center justify-center w-full">
        <div className="max-w-md w-full animate-fade-in-up">
            <h1 className="text-3xl font-display tracking-wider text-light-text dark:text-dark-text mb-2">Welcome</h1>
            <p className="text-muted-text dark:text-dark-muted-text mb-8">Join the community to save recipes, log your film, and more.</p>

            <div className="space-y-4">
                 <Link
                  to="/register"
                  className="block bg-accent text-accent-text dark:bg-dark-accent dark:text-dark-bg font-display tracking-wider py-4 px-5 rounded-3xl active:scale-95 transition-all duration-300 text-lg w-full hover:shadow-lg"
                >
                  Create Account
                </Link>
                 <Link
                  to="/login"
                  className="block bg-white/60 dark:bg-dark-card font-display tracking-wider text-light-text dark:text-dark-text py-4 px-5 rounded-3xl active:scale-95 transition-all duration-300 text-lg w-full"
                >
                  Log In
                </Link>
            </div>
        </div>
      </div>
      <div className="flex-shrink-0 pb-4">
        <p className="text-xs text-muted-text dark:text-dark-muted-text">Film is not dead.</p>
      </div>
    </div>
  );
};

export default Welcome;
