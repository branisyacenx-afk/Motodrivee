/**
 * Subscribe to standard-mapped gamepad connection changes.
 * Returns a cleanup function that removes every registered listener.
 */
export function bindGamepadStatus(onChange: (connected: boolean) => void): () => void;
