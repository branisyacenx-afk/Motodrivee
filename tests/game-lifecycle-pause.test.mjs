import assert from 'node:assert/strict';
import test from 'node:test';
import { bindPauseOnFocusLoss } from '../src/game/pauseOnFocusLoss.mjs';

class FakeEventTarget {
  listeners = new Map();

  addEventListener(type, listener) {
    const current = this.listeners.get(type) ?? new Set();
    current.add(listener);
    this.listeners.set(type, current);
  }

  removeEventListener(type, listener) {
    this.listeners.get(type)?.delete(listener);
  }

  dispatch(type) {
    for (const listener of this.listeners.get(type) ?? []) listener();
  }

  listenerCount() {
    return [...this.listeners.values()].reduce((count, listeners) => count + listeners.size, 0);
  }
}

function setup() {
  const windowTarget = new FakeEventTarget();
  const documentTarget = new FakeEventTarget();
  documentTarget.visibilityState = 'visible';
  let pauses = 0;
  const cleanup = bindPauseOnFocusLoss(
    () => { pauses += 1; },
    windowTarget,
    documentTarget,
  );

  return { windowTarget, documentTarget, cleanup, getPauses: () => pauses };
}

test('pauses when the browser window loses focus and rearms after focus returns', () => {
  const state = setup();

  state.windowTarget.dispatch('blur');
  state.windowTarget.dispatch('blur');
  assert.equal(state.getPauses(), 1);

  state.windowTarget.dispatch('focus');
  state.windowTarget.dispatch('blur');
  assert.equal(state.getPauses(), 2);

  state.cleanup();
});

test('pauses when the page is hidden and does not auto-resume when visible', () => {
  const state = setup();

  state.documentTarget.visibilityState = 'hidden';
  state.documentTarget.dispatch('visibilitychange');
  assert.equal(state.getPauses(), 1);

  state.documentTarget.visibilityState = 'visible';
  state.documentTarget.dispatch('visibilitychange');
  assert.equal(state.getPauses(), 1);

  state.windowTarget.dispatch('blur');
  assert.equal(state.getPauses(), 2);

  state.cleanup();
});

test('treats pagehide and blur as one focus-loss transition', () => {
  const state = setup();

  state.windowTarget.dispatch('pagehide');
  state.windowTarget.dispatch('blur');
  state.documentTarget.visibilityState = 'hidden';
  state.documentTarget.dispatch('visibilitychange');

  assert.equal(state.getPauses(), 1);
  state.cleanup();
});

test('cleans up every listener when the game screen unmounts', () => {
  const state = setup();

  assert.equal(state.windowTarget.listenerCount(), 3);
  assert.equal(state.documentTarget.listenerCount(), 1);

  state.cleanup();

  assert.equal(state.windowTarget.listenerCount(), 0);
  assert.equal(state.documentTarget.listenerCount(), 0);

  state.windowTarget.dispatch('blur');
  state.documentTarget.visibilityState = 'hidden';
  state.documentTarget.dispatch('visibilitychange');
  assert.equal(state.getPauses(), 0);
});
