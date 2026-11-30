function hasStandardGamepad(gamepads) {
  if (!gamepads || !Number.isFinite(gamepads.length)) return false;

  for (let index = 0; index < gamepads.length; index += 1) {
    const gamepad = gamepads[index];
    if (gamepad?.connected && gamepad.mapping === 'standard') return true;
  }

  return false;
}

/**
 * Notify when a standard-mapped gamepad becomes available or disconnects.
 * The connection indicator is informational; input polling remains in input.ts.
 */
export function bindGamepadStatus(
  onChange,
  windowTarget = window,
  getGamepads = () => {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return [];
    return navigator.getGamepads();
  },
) {
  if (typeof onChange !== 'function') {
    throw new TypeError('onChange must be a function');
  }

  let connected = false;

  const refresh = () => {
    let nextConnected = false;
    try {
      nextConnected = hasStandardGamepad(getGamepads());
    } catch {
      // Keep the HUD safe when a browser temporarily blocks gamepad access.
      nextConnected = false;
    }

    if (nextConnected === connected) return;
    connected = nextConnected;
    onChange(connected);
  };

  windowTarget.addEventListener('gamepadconnected', refresh);
  windowTarget.addEventListener('gamepaddisconnected', refresh);
  windowTarget.addEventListener('focus', refresh);
  refresh();

  return () => {
    windowTarget.removeEventListener('gamepadconnected', refresh);
    windowTarget.removeEventListener('gamepaddisconnected', refresh);
    windowTarget.removeEventListener('focus', refresh);
  };
}
