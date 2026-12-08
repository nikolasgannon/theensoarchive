import type { GeoCoords, TravelEstimate } from '../types';

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculates great-circle Haversine distance in kilometres between two coordinates.
 */
export function calculateDistanceKm(from: GeoCoords, to: GeoCoords): number {
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(from.lat)) *
      Math.cos(toRadians(to.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

/**
 * Estimates realistic urban road/footpath travel times from user coordinates to a service location.
 * Applies a 1.25x road-routing factor over straight-line distance.
 */
export function estimateTravelTimes(
  userCoords: GeoCoords,
  serviceCoords?: GeoCoords,
): TravelEstimate {
  if (!serviceCoords) {
    return {
      distanceKm: 0,
      walkMinutes: 0,
      transitMinutes: 0,
      driveMinutes: 0,
      isRemote: true,
    };
  }

  const straightKm = calculateDistanceKm(userCoords, serviceCoords);
  const routeKm = Math.max(0.2, straightKm * 1.25);

  const walkMinutes = Math.max(2, Math.round((routeKm / 4.8) * 60));
  const transitMinutes = Math.max(4, Math.round((routeKm / 22) * 60) + 5);
  const driveMinutes = Math.max(2, Math.round((routeKm / 38) * 60) + 2);

  return {
    distanceKm: Number(routeKm.toFixed(1)),
    walkMinutes,
    transitMinutes,
    driveMinutes,
    isRemote: false,
  };
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const rem = minutes % 60;
  if (rem === 0) {
    return `${hours} hr`;
  }
  return `${hours} hr ${rem} min`;
}
