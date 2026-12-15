import type { RefObject } from 'react';
import { useInView } from 'framer-motion';
import { useTheme } from '@/context/ThemeContext';

/** Run decorative, looping motion only while its section is on screen. */
export const useAmbientMotion = <T extends Element>(ref: RefObject<T | null>) => {
  const isInView = useInView(ref, { margin: '120px', once: false });
  const { animationsEnabled, reducedMotion } = useTheme();

  return isInView && animationsEnabled && !reducedMotion;
};
