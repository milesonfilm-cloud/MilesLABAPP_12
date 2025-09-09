import React from 'react';

interface TimerDisplayProps {
  seconds: number;
}

const formatTime = (totalSeconds: number): string => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

const TimerDisplay: React.FC<TimerDisplayProps> = ({ seconds }) => {
  return (
    <div className="font-mono text-8xl md:text-9xl text-dark-text tracking-tighter">
      {formatTime(seconds)}
    </div>
  );
};

export default TimerDisplay;