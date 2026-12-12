export function clampHudPercent(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function formatHudSpeed(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.round(value));
}

export function formatHudTime(hour, minute) {
  const safeHour = Number.isFinite(hour) ? Math.min(23, Math.max(0, Math.round(hour))) : 0;
  const safeMinute = Number.isFinite(minute) ? Math.min(59, Math.max(0, Math.round(minute))) : 0;
  return `${String(safeHour).padStart(2, '0')}:${String(safeMinute).padStart(2, '0')}`;
}
