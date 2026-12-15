import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { resetScrollLocks } from '@/lib/scrollLock';

interface AnimationContextType {
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
  loadingProgress: number;
  setLoadingProgress: (value: number) => void;
  scrollTo: (target: string | number) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);

export const AnimationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  // Use browser-native scrolling. A continuously running smooth-scroll loop
  // made wheel input feel delayed while the homepage animations were active.
  useEffect(() => {
    return () => {
      resetScrollLocks();
    };
  }, []);

  // Simulate loading progress
  useEffect(() => {
    if (!isLoading) return;

    const durationMs = 950; // 700-1200ms target window
    const exitDelayMs = 180; // allow a brief "100%" moment before fade-out
    const start = performance.now();

    let rafId = 0;
    let exitTimeoutId: number | undefined;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const t = Math.min((now - start) / durationMs, 1);
      const eased = easeOutCubic(t);
      const nextProgress = Math.round(eased * 100);
      setLoadingProgress(nextProgress);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      setLoadingProgress(100);
      exitTimeoutId = window.setTimeout(() => {
        setIsLoading(false);
      }, exitDelayMs);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimeoutId) window.clearTimeout(exitTimeoutId);
    };
  }, [isLoading]);

  const scrollTo = useCallback((target: string | number) => {
    if (typeof target === 'string') {
      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }, []);

  return (
    <AnimationContext.Provider
      value={{
        isLoading,
        setIsLoading,
        loadingProgress,
        setLoadingProgress,
        scrollTo,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
};

export const useAnimation = () => {
  const context = useContext(AnimationContext);
  if (!context) {
    throw new Error('useAnimation must be used within an AnimationProvider');
  }
  return context;
};
