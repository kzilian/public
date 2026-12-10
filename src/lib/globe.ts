/** A place on the globe, in degrees: `turn` around the vertical axis, `tilt` up or down. */
export type Place = { turn: number; tilt: number };

const RING_TILTS = [45, 0, -45];
const MIN_TILES_PER_RING = 5;

/**
 * Three rings of tiles. There are always at least twice as many places as
 * projects, so every project has a coloured "star" next to it.
 */
export function globePlaces(projectCount: number): Place[] {
  const perRing = Math.max(MIN_TILES_PER_RING, Math.ceil((projectCount * 2) / RING_TILTS.length));
  const step = 360 / perRing;
  return RING_TILTS.flatMap((tilt, ring) => {
    // Projects take every second place. With an even number per ring they would
    // line up above each other, so the middle ring is turned by one place.
    const offset = perRing % 2 === 0 && ring === 1 ? step : 0;
    return Array.from({ length: perRing }, (_, i) => ({ turn: i * step + offset, tilt }));
  });
}

/** The shortest way from one angle to another, between -180 and 180 degrees. */
export function shortestTurn(from: number, to: number): number {
  return ((((to - from) % 360) + 540) % 360) - 180;
}
