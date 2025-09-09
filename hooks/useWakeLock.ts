import { useState, useEffect, useRef, useCallback } from 'react';

// The WakeLockSentinel type is available in modern browsers, but may not be in all TS environments.
declare global {
  interface WakeLockSentinel extends EventTarget {
    release(): Promise<void>;
    readonly type: 'screen';
  }
}

export const useWakeLock = () => {
  const [isSupported, setIsSupported] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  useEffect(() => {
    setIsSupported('wakeLock' in navigator);
  }, []);

  const request = useCallback(async () => {
    if (!('wakeLock' in navigator) || wakeLockRef.current) return;
    try {
      wakeLockRef.current = await navigator.wakeLock.request('screen');
      setIsLocked(true);
      wakeLockRef.current.addEventListener('release', () => {
        setIsLocked(false);
        wakeLockRef.current = null;
        console.log('Screen Wake Lock was released');
      });
      console.log('Screen Wake Lock is active.');
    } catch (err: any) {
      console.error(`Could not acquire Wake Lock: ${err.name}, ${err.message}`);
    }
  }, []);

  const release = useCallback(async () => {
    if (!wakeLockRef.current) return;
    try {
      await wakeLockRef.current.release();
    } catch (err: any) {
      console.error(`Could not release Wake Lock: ${err.name}, ${err.message}`);
    }
  }, []);
  
  // Re-acquire the lock if the page becomes visible again
  useEffect(() => {
    const handleVisibilityChange = () => {
        if (wakeLockRef.current && document.visibilityState === 'visible') {
            request();
        }
    };
    
    if (isSupported) {
        document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    return () => {
        if (isSupported) {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        }
    }
  }, [isSupported, request]);


  return { isSupported, isLocked, request, release };
};