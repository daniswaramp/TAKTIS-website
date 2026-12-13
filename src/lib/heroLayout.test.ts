import { describe, expect, it } from 'vitest';
import { HERO_PILL_BLOCK, HERO_TOP_RESERVE_PHONE, heroFigureSizes } from './heroLayout';

describe('heroFigureSizes', () => {
  it('keeps the pill and the phone callout inside short phone stages', () => {
    for (const h of [215, 230, 260, 330]) {
      const { sellerImgH } = heroFigureSizes(375, h);
      expect(sellerImgH + HERO_PILL_BLOCK + HERO_TOP_RESERVE_PHONE).toBeLessThanOrEqual(h);
    }
  });
  it('keeps the seller larger than the crowd', () => {
    for (const [w, h] of [[320, 260], [390, 330], [1280, 420]]) {
      const { midImgH, sellerImgH } = heroFigureSizes(w, h);
      expect(sellerImgH).toBeGreaterThan(midImgH);
    }
  });
  it('leaves desktop sizes unchanged on tall stages', () => {
    expect(heroFigureSizes(1280, 420)).toEqual({ midImgH: 273, sellerImgH: 317 });
  });
});
