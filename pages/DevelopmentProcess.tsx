import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRecipes } from '../contexts/RecipeContext';
import { useTimer } from '../hooks/useTimer';
import { Icon } from '../components/Icon';
import type { Recipe, DevelopmentStep, Process } from '../types';
import { useWakeLock } from '../hooks/useWakeLock';
import { useTheme } from '../contexts/ThemeContext';

const formatTime = (totalSeconds: number): string => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

interface CircularProgressProps {
  seconds: number;
  duration: number;
  progressClass: string;
  isColorProcess: boolean;
}

const CircularProgress: React.FC<CircularProgressProps> = ({ seconds, duration, progressClass, isColorProcess }) => {
    const size = 300;
    const strokeWidth = 20;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const progressValue = duration > 0 ? (duration - seconds) / duration : 0;
    const offset = circumference - progressValue * circumference;

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="absolute">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    stroke="currentColor"
                    className="text-gray-200 dark:text-dark-border"
                    fill="transparent"
                />
            </svg>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 absolute">
                 {isColorProcess && (
                    <defs>
                        <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="50%" stopColor="#8b5cf6" />
                            <stop offset="100%" stopColor="#14b8a6" />
                        </linearGradient>
                    </defs>
                )}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke={isColorProcess ? "url(#progressGradient)" : undefined}
                    className={!isColorProcess ? progressClass : ''}
                    style={{ transition: 'stroke-dashoffset 1s linear' }}
                />
            </svg>
            <div className="relative flex flex-col items-center justify-center">
                 <span className="font-mono text-7xl text-light-text dark:text-dark-text tracking-tight font-medium">
                    {formatTime(seconds)}
                 </span>
            </div>
        </div>
    );
};

interface OverallProgressProps {
  recipe: Recipe;
  currentStepIndex: number;
  currentTime: number;
  progressClass: string;
}

const OverallProgress: React.FC<OverallProgressProps> = ({ recipe, currentStepIndex, currentTime, progressClass }) => {
  const { totalDuration, elapsedDuration } = useMemo(() => {
    const total = recipe.steps.reduce((sum, step) => sum + step.duration, 0);
    const elapsed = recipe.steps
      .slice(0, currentStepIndex)
      .reduce((sum, step) => sum + step.duration, 0);
    return { totalDuration: total, elapsedDuration: elapsed };
  }, [recipe, currentStepIndex]);

  const currentStep = recipe.steps[currentStepIndex];
  const nextStep = recipe.steps[currentStepIndex + 1];
  const currentStepElapsed = currentStep.duration - currentTime;
  const totalElapsed = elapsedDuration + currentStepElapsed;
  const progressPercentage = totalDuration > 0 ? (totalElapsed / totalDuration) * 100 : 0;

  return (
    <div className="w-full max-w-sm mt-8">
      <div className="flex justify-between items-center mb-1.5 text-xs">
        <span className="text-muted-text dark:text-dark-muted-text uppercase tracking-wider font-medium">Overall Progress</span>
        {nextStep && <span className="text-muted-text dark:text-dark-muted-text">Next: <span className="text-light-text dark:text-dark-text font-medium">{nextStep.name}</span></span>}
      </div>
      <div className="w-full bg-gray-200 dark:bg-dark-border rounded-full h-2">
        <div
          className={`${progressClass} h-2 rounded-full`}
          style={{ width: `${progressPercentage}%`, transition: 'width 1s linear' }}
        ></div>
      </div>
    </div>
  );
};

const DevelopmentProcess: React.FC = () => {
  const { recipeId } = useParams<{ recipeId: string }>();
  const { recipes } = useRecipes();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const { isDarkroomMode, toggleDarkroomMode, setDarkroomMode } = useTheme();

  const { isSupported: wakeLockSupported, isLocked: isScreenLocked, request: requestWakeLock, release: releaseWakeLock } = useWakeLock();

  const alarmSound = useMemo(() => {
    const audio = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVSAAAAAAE9PV09XV1lZWVpaW11dXl9gYWJjZGVmZ2hpa2xtbm9wcXJzdHV2d3h5ent8fX5/gIGCg4SFhoeIiYqLjI2Oj5CRkpOUlZaXmJmam5ydnp+goaKjpKWmp6ipqqusra6vsLGys7S1tre4ubq7vL2+v8DBwsPExcbHyMnKy8zNzs/Q0dLT1NXW19jZ2tvc3d7f4OHi4+Tl5ufo6err7O3u7/Dx8vP09fb3+Pn6+/z9/v8AAAAA');
    audio.loop = true;
    return audio;
  }, []);

  const isColorProcess = useMemo(() => {
    if (!recipe) return false;
    return ['C-41', 'E-6', 'ECN-2'].includes(recipe.process);
  }, [recipe]);

  const processTheme = useMemo(() => {
    if (isColorProcess) {
        return { 
            isColor: true,
            progressClass: '', // Not used for color stroke
            overallProgressClass: 'bg-color-spectrum',
            buttonClass: 'bg-color-spectrum text-white',
        };
    }
    // B&W theme
    return {
        isColor: false,
        progressClass: 'stroke-light-text dark:stroke-dark-text',
        overallProgressClass: 'bg-light-text dark:bg-dark-text',
        buttonClass: 'bg-light-text/20 text-light-text border-light-text/20 dark:bg-dark-text/20 dark:text-dark-text dark:border-dark-text/20',
    };
  }, [isColorProcess]);


  const vibrate = useCallback((pattern: number | number[]) => {
    if ('vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  }, []);

  const stopAlarm = useCallback(() => {
    alarmSound.pause();
    alarmSound.currentTime = 0;
    vibrate(0);
  }, [alarmSound, vibrate]);


  const handleStepFinish = () => {
    alarmSound.play();
    vibrate([200, 100, 200, 100, 200]);
  };
  
  useEffect(() => {
    const foundRecipe = recipes.find(r => r.id === recipeId);
    setRecipe(foundRecipe || null);
  }, [recipeId, recipes]);

  useEffect(() => {
    // on unmount, ensure darkroom mode is turned off
    return () => {
      setDarkroomMode(false);
      stopAlarm();
      releaseWakeLock();
    };
  }, [setDarkroomMode, stopAlarm, releaseWakeLock]);

  const currentStep: DevelopmentStep | undefined = recipe?.steps[currentStepIndex];
  const { time, isActive, start, pause, reset } = useTimer(currentStep?.duration ?? 0, handleStepFinish);

  useEffect(() => {
    if (currentStep) {
      reset(currentStep.duration);
    }
  }, [currentStep, reset]);
  
  useEffect(() => {
    if (isActive) {
      requestWakeLock();
    } else {
      releaseWakeLock();
    }
  }, [isActive, requestWakeLock, releaseWakeLock]);


  const isFinished = time === 0 && !isActive;

  const handleStartPause = () => {
    vibrate(50);
    if(isActive) {
      pause();
    } else {
      if (isFinished) return; // Don't start if finished
      start();
    }
  };

  const goToNextStep = () => {
    vibrate(50);
    stopAlarm();
    if (recipe && currentStepIndex < recipe.steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else if (recipe && currentStepIndex >= recipe.steps.length - 1) {
       navigate('/develop');
    }
  };
  
  if (!recipe || !currentStep) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-muted-text dark:text-dark-muted-text">Recipe not found.</h2>
        <Link to="/develop" className="mt-4 inline-block text-success hover:underline">
          Back to Development Guide
        </Link>
      </div>
    );
  }
  
  const isLastStep = currentStepIndex >= recipe.steps.length - 1;

  return (
    <div className={`flex flex-col absolute inset-0 bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text ${isDarkroomMode ? 'darkroom-mode' : ''}`}>
       <header className="flex items-center justify-between p-4 flex-shrink-0 process-page-header-safe">
          <button onClick={() => navigate('/develop')} className="w-12 h-12 flex items-center justify-center rounded-full bg-card-bg dark:bg-dark-card hover:bg-white dark:hover:bg-dark-border active:scale-95 transition-all border border-gray-200/80 dark:border-dark-border">
            <Icon name="arrow-left" className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">{currentStep.name}</h1>
          <button onClick={toggleDarkroomMode} className="w-12 h-12 flex items-center justify-center rounded-full bg-card-bg dark:bg-dark-card hover:bg-white dark:hover:bg-dark-border active:scale-95 transition-all border border-gray-200/80 dark:border-dark-border" aria-label="Toggle Darkroom Mode">
            <Icon name="bulb" className="w-6 h-6" />
          </button>
       </header>
       
      <main className="flex-grow flex flex-col items-center justify-center text-center p-4 overflow-y-auto">
        <div className="flex flex-col items-center my-4">
            <CircularProgress 
              seconds={time} 
              duration={currentStep.duration}
              progressClass={processTheme.progressClass}
              isColorProcess={processTheme.isColor}
            />
        </div>

        <OverallProgress
            recipe={recipe}
            currentStepIndex={currentStepIndex}
            currentTime={time}
            progressClass={processTheme.overallProgressClass}
        />

        <div className="w-full max-w-sm mt-4">
            <p className="text-lg text-muted-text dark:text-dark-muted-text min-h-[2.25rem]">
                {isFinished ? `Step Complete!` : (currentStep.notes || `Agitate as required.`)}
            </p>
        </div>
      </main>

      <footer className="w-full p-4 text-center flex-shrink-0 process-page-footer-safe">
        <div className="flex justify-center items-center gap-6">
            <button
              onClick={handleStartPause}
              className={`w-24 h-24 rounded-full font-bold flex items-center justify-center transition-all duration-150 active:scale-95 border border-gray-200/80 dark:border-dark-border ${
                isFinished 
                ? 'bg-gray-100 dark:bg-dark-card text-muted-text dark:text-dark-muted-text cursor-not-allowed'
                : `bg-card-bg dark:bg-dark-card`
              }`}
            >
              {isActive ? <Icon name="pause" className="w-10 h-10"/> : <Icon name="play" className="w-10 h-10"/>}
            </button>
             <button
              onClick={goToNextStep}
              className={`w-24 h-24 rounded-full font-bold flex items-center justify-center transition-all duration-150 active:scale-95 ${processTheme.buttonClass}`}
            >
              {isLastStep && isFinished ? <Icon name="check" className="w-10 h-10"/> : <Icon name="next" className="w-10 h-10"/>}
            </button>
        </div>
      </footer>
    </div>
  );
};

export default DevelopmentProcess;