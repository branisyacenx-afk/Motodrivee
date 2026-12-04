import test from 'node:test';
import assert from 'node:assert/strict';
import { clampHudPercent } from '../src/game/hudMeter.mjs';

test('clamps values below zero and above one hundred', () => {
  assert.equal(clampHudPercent(-12), 0);
  assert.equal(clampHudPercent(140), 100);
});

test('rounds fractional percentages to whole values', () => {
  assert.equal(clampHudPercent(12.4), 12);
  assert.equal(clampHudPercent(12.6), 13);
});

test('keeps valid percentages unchanged', () => {
  assert.equal(clampHudPercent(0), 0);
  assert.equal(clampHudPercent(42), 42);
  assert.equal(clampHudPercent(100), 100);
});

test('maps non-finite values to zero', () => {
  assert.equal(clampHudPercent(Number.NaN), 0);
  assert.equal(clampHudPercent(Number.POSITIVE_INFINITY), 0);
  assert.equal(clampHudPercent(Number.NEGATIVE_INFINITY), 0);
});
