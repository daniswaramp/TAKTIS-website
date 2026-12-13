import { describe, expect, it } from 'vitest';
import { topoFrameDelay, topoIsSettled } from './topoSchedule';

const still = { x: 100, y: 100, tx: 100, ty: 100, lift: 1, targetLift: 1, ripplesActive: false, bloom: 1 };

describe('topoIsSettled', () => {
  it('is settled when the pointer has caught up, no ripple runs and the opening bloom is over', () => {
    expect(topoIsSettled(still)).toBe(true);
  });
  it('is not settled while the pointer glow is still catching up', () => {
    expect(topoIsSettled({ ...still, tx: 140 })).toBe(false);
    expect(topoIsSettled({ ...still, lift: 0.5 })).toBe(false);
  });
  it('is not settled while a ripple runs or the opening bloom plays', () => {
    expect(topoIsSettled({ ...still, ripplesActive: true })).toBe(false);
    expect(topoIsSettled({ ...still, bloom: 0.6 })).toBe(false);
  });
  it('treats a pointer that never entered the page as settled', () => {
    expect(topoIsSettled({ ...still, x: -9999, y: -9999, tx: -9999, ty: -9999, lift: 0, targetLift: 0 })).toBe(true);
  });
});

describe('topoFrameDelay', () => {
  it('draws every frame while the background reacts to the pointer', () => {
    expect(topoFrameDelay(false, false)).toBe(0);
    expect(topoFrameDelay(false, true)).toBe(0);
  });
  it('slows the slow drift to a few frames a second when nothing else moves', () => {
    expect(topoFrameDelay(true, false)).toBeCloseTo(1000 / 15);
    expect(topoFrameDelay(true, true)).toBeCloseTo(1000 / 8);
  });
});
