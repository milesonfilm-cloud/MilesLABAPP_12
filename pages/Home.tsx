import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { MilesLogo } from '../components/Header';

const navItems = [
  { to: '/develop', icon: 'book-open', title: 'Recipes' },
  { to: '/create', icon: 'add', title: 'Create Recipe' },
  { to: '/tools', icon: 'calculator', title: 'Darkroom Tools' },
  { to: '/safety', icon: 'shield', title: 'Safety Guide' },
  { to: '/community', icon: 'users', title: 'Community Tips' },
  { to: '/learn', icon: 'bulb', title: 'Learn Photo' },
];

const colorMap = [
    { text: 'text-retro-cream', bg: 'bg-retro-red' },
    { text: 'text-dark-text', bg: 'bg-retro-yellow' },
    { text: 'text-retro-cream', bg: 'bg-retro-sky' },
];

const wittyStatements = [
    "What masterpiece are we developing today?",
    "Ready to capture some light?",
    "Time to make some magic in the dark.",
    "What story will your negatives tell?",
];

const GreetingContent: React.FC = () => {
  const statement = useMemo(() => {
    return wittyStatements[Math.floor(Math.random() * wittyStatements.length)];
  }, []);


  return (
    <div className="w-full max-w-md mx-auto text-center">
      <h1 className="text-2xl text-dark-text font-semibold">Good morning!</h1>
      <p className="text-lg text-muted-text mt-1">{statement}</p>
    </div>
  );
};

const WidgetCard: React.FC<{ to: string; icon: string; title: string; bgColorClass: string; textColorClass: string; }> = ({ to, icon, title, bgColorClass, textColorClass }) => (
  <Link
    to={to}
    className={`block rounded-3xl p-4 transition-all duration-300 hover:-translate-y-1 ${bgColorClass} border border-gray-200/80 hover:shadow-glow`}
  >
    <div className="flex flex-col text-left h-full space-y-3">
      <Icon name={icon} className={`w-5 h-5 ${textColorClass}`} />
      <p className={`text-sm font-medium ${textColorClass} leading-tight`}>{title}</p>
    </div>
  </Link>
);

const Home: React.FC = () => {
  const widgetColors = useMemo(() => {
    const shuffledColors = [...colorMap].sort(() => Math.random() - 0.5);
    // Duplicate for 6 widgets
    return [...shuffledColors, ...shuffledColors];
  }, []);


  return (
    <div className="flex flex-col flex-grow">
      <header 
        className="flex-shrink-0 flex items-center justify-center px-6"
        style={{ paddingTop: 'calc(1.5rem + var(--safe-top))', paddingBottom: '1.5rem' }}
      >
        <Link to="/" className="flex-shrink-0">
          <MilesLogo className="text-4xl" />
        </Link>
      </header>

      <main className="flex-grow flex items-center justify-center px-4">
        <GreetingContent />
      </main>

      <footer className="flex-shrink-0 p-4" style={{ paddingBottom: 'calc(1rem + var(--safe-bottom))' }}>
        <div className="grid grid-cols-3 gap-4">
          {navItems.map((item, index) => (
              <WidgetCard 
                key={item.to} 
                {...item} 
                bgColorClass={widgetColors[index % widgetColors.length].bg}
                textColorClass={widgetColors[index % widgetColors.length].text}
              />
          ))}
        </div>
      </footer>
    </div>
  );
};

export default Home;