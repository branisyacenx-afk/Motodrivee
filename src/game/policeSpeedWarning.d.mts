export declare const POLICE_SPEED_LIMIT_KMH: number;
export declare const POLICE_SPEED_WARNING_KMH: number;

export declare function isPoliceSpeeding(
  speedMetersPerSecond: number,
  inPoliceZone: boolean,
  speedThresholdKmh?: number,
): boolean;
