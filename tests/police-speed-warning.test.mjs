import assert from 'node:assert/strict';
import test from 'node:test';
import { isPoliceSpeeding, POLICE_SPEED_LIMIT_KMH } from '../src/game/policeSpeedWarning.mjs';

test('does not warn outside a police zone', () => {
  assert.equal(isPoliceSpeeding(30, false), false);
});

test('does not warn at the exact speed limit', () => {
  assert.equal(isPoliceSpeeding(POLICE_SPEED_LIMIT_KMH / 3.6, true), false);
});

test('warns immediately above the enforcement limit', () => {
  assert.equal(isPoliceSpeeding((POLICE_SPEED_LIMIT_KMH + 0.01) / 3.6, true), true);
});

test('supports an explicit alternate limit', () => {
  assert.equal(isPoliceSpeeding(20, true, 70), true);
  assert.equal(isPoliceSpeeding(20, true, 80), false);
});

test('ignores invalid speed and limit values', () => {
  assert.equal(isPoliceSpeeding(Number.NaN, true), false);
  assert.equal(isPoliceSpeeding(Number.POSITIVE_INFINITY, true), false);
  assert.equal(isPoliceSpeeding(20, true, Number.NaN), false);
  assert.equal(isPoliceSpeeding(20, true, 0), false);
});
