import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isPoliceSpeeding,
  POLICE_SPEED_LIMIT_KMH,
  POLICE_SPEED_WARNING_KMH,
} from '../src/game/policeSpeedWarning.mjs';

test('does not warn outside a police zone', () => {
  assert.equal(isPoliceSpeeding(30, false, POLICE_SPEED_WARNING_KMH), false);
});

test('does not warn at the early-warning threshold', () => {
  assert.equal(isPoliceSpeeding(POLICE_SPEED_WARNING_KMH / 3.6, true, POLICE_SPEED_WARNING_KMH), false);
});

test('warns above 55 km/h before the 60 km/h fine threshold', () => {
  assert.equal(isPoliceSpeeding((POLICE_SPEED_WARNING_KMH + 0.01) / 3.6, true, POLICE_SPEED_WARNING_KMH), true);
  assert.equal(isPoliceSpeeding((POLICE_SPEED_LIMIT_KMH - 0.01) / 3.6, true, POLICE_SPEED_WARNING_KMH), true);
});

test('keeps the enforcement threshold at 60 km/h', () => {
  assert.equal(isPoliceSpeeding(POLICE_SPEED_LIMIT_KMH / 3.6, true), false);
  assert.equal(isPoliceSpeeding((POLICE_SPEED_LIMIT_KMH + 0.01) / 3.6, true), true);
});

test('supports an explicit alternate threshold', () => {
  assert.equal(isPoliceSpeeding(20, true, 70), true);
  assert.equal(isPoliceSpeeding(20, true, 80), false);
});

test('ignores invalid speed and threshold values', () => {
  assert.equal(isPoliceSpeeding(Number.NaN, true), false);
  assert.equal(isPoliceSpeeding(Number.POSITIVE_INFINITY, true), false);
  assert.equal(isPoliceSpeeding(20, true, Number.NaN), false);
  assert.equal(isPoliceSpeeding(20, true, 0), false);
});
