// The topography background drifts very slowly (a full noise cycle takes minutes), so once the
// pointer glow has caught up and no ripple runs, drawing 60 frames a second only burns CPU and GPU.
// These helpers decide when the loop may drop to a few frames a second without a visible change.

export const TOPO_IDLE_FPS = 15;
export const TOPO_IDLE_FPS_LIGHT = 8;

export interface TopoMotionState {
  x: number;
  y: number;
  tx: number;
  ty: number;
  lift: number;
  targetLift: number;
  ripplesActive: boolean;
  bloom: number;
}

export function topoIsSettled(s: TopoMotionState): boolean {
  if (s.ripplesActive || s.bloom < 1) return false;
  if (Math.abs(s.targetLift - s.lift) > 0.005) return false;
  if (s.lift > 0.005 && (Math.abs(s.tx - s.x) > 0.25 || Math.abs(s.ty - s.y) > 0.25)) return false;
  return true;
}

/** Milliseconds to wait before the next draw: 0 means draw on the next animation frame. */
export function topoFrameDelay(settled: boolean, light: boolean): number {
  if (!settled) return 0;
  return 1000 / (light ? TOPO_IDLE_FPS_LIGHT : TOPO_IDLE_FPS);
}
