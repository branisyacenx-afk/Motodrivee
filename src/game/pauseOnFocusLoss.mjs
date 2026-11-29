/**
 * Pause gameplay when the browser window or page stops being active.
 * The game intentionally stays paused after focus returns so the player
 * can resume deliberately instead of moving as soon as the tab is restored.
 */
export function bindPauseOnFocusLoss(onPause, windowTarget = window, documentTarget = document) {
  if (typeof onPause !== 'function') {
    throw new TypeError('onPause must be a function');
  }

  let pauseRequested = false;

  const pauseOnce = () => {
    if (pauseRequested) return;
    pauseRequested = true;
    onPause();
  };

  const onFocus = () => {
    if (documentTarget.visibilityState === 'visible') {
      pauseRequested = false;
    }
  };

  const onVisibilityChange = () => {
    if (documentTarget.visibilityState === 'visible') {
      pauseRequested = false;
    } else {
      pauseOnce();
    }
  };

  windowTarget.addEventListener('blur', pauseOnce);
  windowTarget.addEventListener('focus', onFocus);
  windowTarget.addEventListener('pagehide', pauseOnce);
  documentTarget.addEventListener('visibilitychange', onVisibilityChange);

  return () => {
    windowTarget.removeEventListener('blur', pauseOnce);
    windowTarget.removeEventListener('focus', onFocus);
    windowTarget.removeEventListener('pagehide', pauseOnce);
    documentTarget.removeEventListener('visibilitychange', onVisibilityChange);
  };
}
