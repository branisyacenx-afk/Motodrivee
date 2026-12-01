export const POLICE_SPEED_LIMIT_KMH = 60;
export const POLICE_SPEED_WARNING_KMH = 55;

export function isPoliceSpeeding(
  speedMetersPerSecond,
  inPoliceZone,
  speedThresholdKmh = POLICE_SPEED_LIMIT_KMH,
) {
  return inPoliceZone === true
    && Number.isFinite(speedMetersPerSecond)
    && Number.isFinite(speedThresholdKmh)
    && speedThresholdKmh > 0
    && speedMetersPerSecond * 3.6 - speedThresholdKmh > 1e-6;
}
