/**
 * Pause gameplay on browser focus loss, page hide, or hidden document state.
 * Returns a cleanup function that removes every registered listener.
 */
export function bindPauseOnFocusLoss(onPause: () => void): () => void;
