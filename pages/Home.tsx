import React, { useState, useRef } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { MilesLogo } from '../components/Header';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

const cardsData = [
  {
    id: 'recipes',
    title: 'Develop',
    subtitle: 'Film & Darkroom Recipes',
    icon: 'timer',
    path: '/develop',
    gradient: 'from-rose-300/70 via-red-400/70 to-orange-500/70',
    iconColor: 'text-rose-900',
  },
  {
    id: 'logbook',
    title: 'Logbook',
    subtitle: 'Track Your Film Rolls',
    icon: 'collection',
    path: '/logbook',
    gradient: 'from-amber-300/70 via-yellow-400/70 to-orange-500/70',
    iconColor: 'text-amber-900',
  },
  {
    id: 'community',
    title: 'Community',
    subtitle: 'Photowalks & Events',
    icon: 'users',
    path: '/community',
    gradient: 'from-lime-400/70 via-green-500/70 to-emerald-600/70',
    iconColor: 'text-green-900',
  },
  {
    id: 'essentials',
    title: 'Essentials',
    subtitle: 'Calculators & Safety',
    icon: 'wrench',
    path: '/essentials',
    gradient: 'from-cyan-300/70 via-sky-400/70 to-blue-500/70',
    iconColor: 'text-cyan-900',
  },
  {
    id: 'marketplace',
    title: 'Marketplace',
    subtitle: 'Buy, Sell & Trade Gear',
    icon: 'shopping-cart',
    path: '/marketplace',
    gradient: 'from-purple-300/70 via-violet-400/70 to-indigo-500/70',
    iconColor: 'text-purple-900',
  },
];

const Home = () => {
  const navigate = useNavigate();
  const communityCardIndex = cardsData.findIndex(card => card.id === 'community');
  const [activeIndex, setActiveIndex] = useState(communityCardIndex > -1 ? communityCardIndex : 0);
  const [dragInfo, setDragInfo] = useState({
    isDragging: false,
    startX: 0,
    diff: 0,
  });
  const cardStackRef = useRef<HTMLDivElement>(null);
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { currentUser } = useAuth();

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return; // Only main button
    setDragInfo({
      isDragging: true,
      startX: e.clientX,
      diff: 0,
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragInfo.isDragging) return;
    const diff = e.clientX - dragInfo.startX;
    setDragInfo(prev => ({ ...prev, diff }));
  };
  
  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragInfo.isDragging) return;
    
    const threshold = e.currentTarget.offsetWidth / 3;

    if (Math.abs(dragInfo.diff) > threshold) {
      const direction = dragInfo.diff < 0 ? 1 : -1;
      let nextIndex = activeIndex + direction;
      if (nextIndex < 0) nextIndex = cardsData.length - 1;
      if (nextIndex >= cardsData.length) nextIndex = 0;
      setActiveIndex(nextIndex);
    }

    setDragInfo({ isDragging: false, startX: 0, diff: 0 });
  };
  
  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if(dragInfo.isDragging) {
        handlePointerUp(e);
    }
  };

  const handleCardClick = (path: string, index: number) => {
    // A small tolerance to differentiate a click from a small drag
    if (Math.abs(dragInfo.diff) > 10) return;

    if (index !== activeIndex) {
      // If a side card is clicked, bring it to the center
      setActiveIndex(index);
    } else {
      // If the center card is clicked, navigate
      navigate(path);
    }
  };

  const getCardStyle = (index: number) => {
    let offset = index - activeIndex;

    // Handle wrap-around for a circular carousel
    if (Math.abs(offset) > cardsData.length / 2) {
      offset = offset < 0 ? offset + cardsData.length : offset - cardsData.length;
    }

    const isCenter = offset === 0;
    const isVisible = Math.abs(offset) <= 1;

    // Dragging only affects the center card
    const dragX = isCenter ? dragInfo.diff : 0;
    
    // New 3D transform values for the arc effect
    const rotation = offset * -25; // Tilt angle in degrees
    const zDepth = -Math.abs(offset) * 120; // Push back in pixels
    const xOffset = offset * 55; // Horizontal separation in percentage

    const zIndex = cardsData.length - Math.abs(offset);
    const opacity = isVisible ? 1 : 0; // Show only adjacent cards
    const filter = isCenter ? 'brightness(1)' : 'brightness(0.8)';
    
    const pointerEvents = isVisible ? 'auto' : 'none';

    // The transition should be specific and will-change hints the browser to optimize animations.
    // This reduces jank and perceived lag when cards are selected.
    const transition = dragInfo.isDragging && isCenter
      ? 'none'
      : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)';

    return {
      transform: `translateX(calc(-50% + ${dragX}px)) translateX(${xOffset}%) translateZ(${zDepth}px) rotateY(${rotation}deg)`,
      transformOrigin: 'center center',
      zIndex,
      opacity,
      filter,
      pointerEvents,
      transition,
      willChange: 'transform, opacity, filter',
    };
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center overflow-hidden relative touch-none bg-light-bg dark:bg-gradient-to-br dark:from-dark-card dark:to-dark-bg">
        <div className="absolute top-0 w-full px-4 sm:px-6 lg:px-8 header-safe z-20">
            <div className="relative flex items-center justify-between h-20">
                <div className="absolute left-0 top-1/2 -translate-y-1/2">
                   {currentUser && (
                       <NavLink to="/profile" className="w-10 h-10 flex items-center justify-center rounded-full bg-light-bg/60 dark:bg-dark-card/60 hover:bg-light-bg dark:hover:bg-dark-border active:scale-95 transition-all" aria-label="View Profile">
                           {currentUser.profilePhoto ? (
                               <img src={currentUser.profilePhoto} alt="Profile" className="w-10 h-10 rounded-full object-cover" />
                           ) : (
                               <Icon name="user" className="w-6 h-6 text-light-text dark:text-dark-text" />
                           )}
                       </NavLink>
                   )}
               </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <MilesLogo className="text-4xl" />
                </div>
                <button
                    onClick={toggleDarkMode}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-light-bg/60 dark:bg-dark-card/60 hover:bg-light-bg dark:hover:bg-dark-border active:scale-95 transition-all"
                    aria-label="Toggle dark mode"
                >
                    <Icon name={isDarkMode ? 'sun' : 'moon'} className="w-6 h-6 text-light-text dark:text-dark-text" />
                </button>
            </div>
        </div>
        
        <div 
            ref={cardStackRef}
            className="relative w-full h-[360px] sm:h-[420px] flex items-center justify-center mt-8"
            style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
        >
            <div 
                className="absolute inset-[-150px] bg-gradient-to-br from-lime-400 via-sky-500 to-red-500 rounded-full animate-slow-spin -z-10 opacity-0 dark:opacity-20"
                style={{ filter: 'blur(160px)' }}
            />
            {cardsData.map((card, index) => {
              const style = getCardStyle(index);
              const isCenter = index === activeIndex;

              return (
                <div
                    key={card.id}
                    className={`absolute left-1/2 top-0 w-[240px] h-[360px] sm:w-[280px] sm:h-[420px] p-5 rounded-4xl backdrop-blur-2xl ring-1 ring-inset ring-white/30 dark:ring-dark-border shadow-xl shadow-black/20 dark:shadow-black/40 flex flex-col justify-between bg-gradient-to-br ${card.gradient} ${isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'}`}
                    style={style}
                    onPointerDown={isCenter ? handlePointerDown : undefined}
                    onPointerMove={isCenter ? handlePointerMove : undefined}
                    onPointerUp={isCenter ? handlePointerUp : undefined}
                    onPointerLeave={isCenter ? handlePointerLeave : undefined}
                    onClick={() => handleCardClick(card.path, index)}
                    aria-label={isCenter ? `Navigate to ${card.title}` : `Focus on ${card.title}`}
                    role="button"
                    tabIndex={isCenter ? 0 : -1}
                >
                  <div>
                    <h2 className="text-xl font-bold text-light-text/90 dark:text-dark-text/90">{card.title}</h2>
                    <p className="text-light-text/80 dark:text-dark-text/70 font-medium mt-1">{card.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Icon name={card.icon} className={`w-8 h-8 ${card.iconColor}`} />
                    <Icon name="logo-graphic" className="w-8 h-8 text-light-text/10 dark:text-dark-text/10" />
                  </div>
                </div>
              );
            })}
        </div>
        <p className="absolute bottom-10 text-muted-text/80 dark:text-dark-muted-text/80 text-sm flex items-center gap-2" style={{ paddingBottom: 'var(--safe-bottom)'}}>
            <Icon name="arrow-left" className="w-4 h-4" />
            <span>Drag or tap cards</span>
            <Icon name="arrow-right" className="w-4 h-4" />
        </p>
    </div>
  );
};

export default Home;
