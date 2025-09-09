import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { MilesLogo } from '../components/Header';

const photoQuotes = [
    { quote: "The negative is the score, and the print is the performance.", author: "Ansel Adams" },
    { quote: "Don't shoot what it looks like. Shoot what it feels like.", author: "David Alan Harvey" },
    { quote: "In photography, there is a reality so subtle that it becomes more real than reality.", author: "Alfred Stieglitz" },
    { quote: "For me, the camera is a sketchbook, an instrument of intuition and spontaneity.", author: "Henri Cartier-Bresson" },
];


const Welcome: React.FC = () => {
  const quote = useMemo(() => {
    return photoQuotes[Math.floor(Math.random() * photoQuotes.length)];
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-center h-full flex-grow p-4 relative">
      <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        <Icon name="logo-graphic" className="w-24 h-24 text-dark-text mx-auto" />
      </div>
      <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <MilesLogo className="text-5xl mt-6" />
      </div>
      <div className="mt-8 w-full max-w-xs opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
        <Link
          to="/home"
          className="block bg-accent text-accent-text font-display tracking-wider py-2 px-5 rounded-3xl active:scale-95 transition-all duration-300 text-sm w-full hover:shadow-glow"
        >
          Enter the Darkroom
        </Link>
      </div>
       <div className="mt-12 w-full max-w-md opacity-0 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
        <p className="text-sm text-dark-text italic">"{quote.quote}"</p>
        <p className="text-xs text-muted-text text-right mt-2">- {quote.author}</p>
      </div>
    </div>
  );
};

export default Welcome;