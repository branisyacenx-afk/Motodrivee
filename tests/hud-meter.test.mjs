import test from 'node:test';
import assert from 'node:assert/strict';
import { clampHudPercent, formatHudSpeed } from '../src/game/hudMeter.mjs';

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

test('maps non-finite percentages to zero', () => {
  assert.equal(clampHudPercent(Number.NaN), 0);
  assert.equal(clampHudPercent(Number.POSITIVE_INFINITY), 0);
  assert.equal(clampHudPercent(Number.NEGATIVE_INFINITY), 0);
});

test('rounds finite speed values without changing the simulation value', () => {
  assert.equal(formatHudSpeed(64.6), 65);
  assert.equal(formatHudSpeed(64.4), 64);
  assert.equal(formatHudSpeed(0), 0);
});

test('prevents negative or non-finite speed values from appearing in the HUD', () => {
  assert.equal(formatHudSpeed(-8), 0);
  assert.equal(formatHudSpeed(Number.NaN), 0);
  assert.equal(formatHudSpeed(Number.POSITIVE_INFINITY), 0);
  assert.equal(formatHudSpeed(Number.NEGATIVE_INFINITY), 0);
});

test('formats valid game clock values as a two-digit time', () => {
  assert.equal(formatHudTime(7, 5), '07:05');
  assert.equal(formatHudTime(19, 42), '19:42');
});

test('clamps out-of-range game clock values without wrapping the day', () => {
  assert.equal(formatHudTime(-4, -2), '00:00');
  assert.equal(formatHudTime(28, 75), '23:59');
});

test('uses a safe midnight fallback for non-finite clock values', () => {
  assert.equal(formatHudTime(Number.NaN, Number.POSITIVE_INFINITY), '00:00');
  assert.equal(formatHudTime(Number.NEGATIVE_INFINITY, Number.NaN), '00:00');
});
