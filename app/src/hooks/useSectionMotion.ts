import { useEffect, useState, type RefObject } from 'react';
import { useInView } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

/** Share one section observer between one-time reveals and visible ambient motion. */
export const useSectionMotion = <T extends Element>(ref: RefObject<T | null>) => {
  const isVisible = useInView(ref, { margin: '-100px', once: false });
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const { animationsEnabled, reducedMotion } = useTheme();

  useEffect(() => {
    if (isVisible) setHasBeenVisible(true);
  }, [isVisible]);

  return {
    hasBeenVisible,
    animateAmbient: isVisible && animationsEnabled && !reducedMotion,
  };
};
