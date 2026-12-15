/**
 * Reference-counted lock for overlays that temporarily disable page scrolling.
 *
 * Radix dialogs manage their own modal scroll lock. This shared lock currently
 * covers the mobile navigation menu and supports nested page overlays.
 */

let locks = 0;

export const acquireScrollLock = (): void => {
  locks += 1;
  if (locks === 1) {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }
};

export const releaseScrollLock = (): void => {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
};

/** Failsafe: force scroll back on (route changes, error boundaries). */
export const resetScrollLocks = (): void => {
  locks = 0;
  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }
};
