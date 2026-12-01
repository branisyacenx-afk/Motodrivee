export const POLICE_SPEED_LIMIT_KMH = 60;

export function isPoliceSpeeding(
  speedMetersPerSecond,
  inPoliceZone,
  speedLimitKmh = POLICE_SPEED_LIMIT_KMH,
) {
  return inPoliceZone === true
    && Number.isFinite(speedMetersPerSecond)
    && Number.isFinite(speedLimitKmh)
    && speedLimitKmh > 0
    && speedMetersPerSecond * 3.6 - speedLimitKmh > 1e-6;
}
