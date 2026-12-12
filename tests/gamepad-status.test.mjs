import assert from 'node:assert/strict';
import test from 'node:test';
import { bindGamepadStatus } from '../src/game/gamepadStatus.mjs';

class FakeWindow {
  listeners = new Map();

  addEventListener(type, listener) {
    const listeners = this.listeners.get(type) ?? new Set();
    listeners.add(listener);
    this.listeners.set(type, listeners);
  }

  removeEventListener(type, listener) {
    this.listeners.get(type)?.delete(listener);
  }

  dispatch(type) {
    for (const listener of this.listeners.get(type) ?? []) listener();
  }

  listenerCount() {
    return [...this.listeners.values()].reduce((total, listeners) => total + listeners.size, 0);
  }
}

function standardGamepad(connected = true) {
  return { connected, mapping: 'standard' };
}

test('reports an already connected standard gamepad on subscription', () => {
  const windowTarget = new FakeWindow();
  const updates = [];

  const cleanup = bindGamepadStatus(
    (connected) => updates.push(connected),
    windowTarget,
    () => [standardGamepad()],
  );

  assert.deepEqual(updates, [true]);
  cleanup();
});

test('reports connection and disconnection transitions', () => {
  const windowTarget = new FakeWindow();
  const updates = [];
  let gamepads = [];

  const cleanup = bindGamepadStatus(
    (connected) => updates.push(connected),
    windowTarget,
    () => gamepads,
  );

  gamepads = [standardGamepad()];
  windowTarget.dispatch('gamepadconnected');
  windowTarget.dispatch('gamepadconnected');

  gamepads = [standardGamepad(false)];
  windowTarget.dispatch('gamepaddisconnected');

  assert.deepEqual(updates, [true, false]);
  cleanup();
});

test('ignores disconnected and non-standard controllers', () => {
  const windowTarget = new FakeWindow();
  const updates = [];
  let gamepads = [
    standardGamepad(false),
    { connected: true, mapping: 'vendor-specific' },
  ];

  const cleanup = bindGamepadStatus(
    (connected) => updates.push(connected),
    windowTarget,
    () => gamepads,
  );

  assert.deepEqual(updates, []);

  gamepads = [standardGamepad()];
  windowTarget.dispatch('gamepadconnected');
  assert.deepEqual(updates, [true]);
  cleanup();
});

test('refreshes controller state when the game window regains focus', () => {
  const windowTarget = new FakeWindow();
  const updates = [];
  let gamepads = [];

  const cleanup = bindGamepadStatus(
    (connected) => updates.push(connected),
    windowTarget,
    () => gamepads,
  );

  gamepads = [standardGamepad()];
  windowTarget.dispatch('focus');

  assert.deepEqual(updates, [true]);
  cleanup();
});

test('treats temporary Gamepad API errors as disconnected and recovers later', () => {
  const windowTarget = new FakeWindow();
  const updates = [];
  let shouldThrow = true;

  const cleanup = bindGamepadStatus(
    (connected) => updates.push(connected),
    windowTarget,
    () => {
      if (shouldThrow) throw new Error('Gamepad access unavailable');
      return [standardGamepad()];
    },
  );

  assert.deepEqual(updates, []);
  shouldThrow = false;
  windowTarget.dispatch('focus');

  assert.deepEqual(updates, [true]);
  cleanup();
});

test('removes all listeners on cleanup', () => {
  const windowTarget = new FakeWindow();
  const updates = [];
  let gamepads = [standardGamepad()];

  const cleanup = bindGamepadStatus(
    (connected) => updates.push(connected),
    windowTarget,
    () => gamepads,
  );

  assert.deepEqual(updates, [true]);
  assert.equal(windowTarget.listenerCount(), 3);

  cleanup();
  assert.equal(windowTarget.listenerCount(), 0);

  gamepads = [];
  windowTarget.dispatch('gamepaddisconnected');
  assert.deepEqual(updates, [true]);
});
