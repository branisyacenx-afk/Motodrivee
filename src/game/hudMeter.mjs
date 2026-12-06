export function clampHudPercent(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function formatHudSpeed(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value));
}
