/**
 * Reference counted scroll lock for modals.
 *
 * A counter keeps nested dialogs from restoring page scrolling while another
 * dialog is still open.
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
