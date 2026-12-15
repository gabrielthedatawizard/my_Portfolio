import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { resetScrollLocks } from '@/lib/scrollLock';
import { useTheme } from '@/context/ThemeContext';

interface AnimationContextType {
  isLoading: boolean;
  setIsLoading: (value: boolean) => void;
  scrollTo: (target: string | number) => void;
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined);
const LoadingProgressContext = createContext<number | undefined>(undefined);

export const AnimationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const { animationsEnabled, reducedMotion } = useTheme();

  // Release any page scroll lock if the provider unmounts.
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
    const behavior: ScrollBehavior = animationsEnabled && !reducedMotion ? 'smooth' : 'auto';

    if (typeof target === 'string') {
      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ behavior });
      }
    } else {
      window.scrollTo({ top: target, behavior });
    }
  }, [animationsEnabled, reducedMotion]);

  const animationValue = useMemo(
    () => ({ isLoading, setIsLoading, scrollTo }),
    [isLoading, scrollTo]
  );

  return (
    <AnimationContext.Provider value={animationValue}>
      <LoadingProgressContext.Provider value={loadingProgress}>
        {children}
      </LoadingProgressContext.Provider>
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

export const useLoadingProgress = () => {
  const progress = useContext(LoadingProgressContext);
  if (progress === undefined) {
    throw new Error('useLoadingProgress must be used within an AnimationProvider');
  }
  return progress;
};
