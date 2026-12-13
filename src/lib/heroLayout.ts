/**
 * Figure sizes for the hero crowd stage.
 * The "Anda/You" pill sits on top of the seller figure inside a clipped stage,
 * so the seller must leave room for the pill and, on phones, for the callout
 * pill pinned to the top of the stage.
 */
export const HERO_PILL_BLOCK = 32; // pill height (~26px) + mb-1.5
export const HERO_TOP_RESERVE_PHONE = 46; // mobile callout (top 8px, ~30px tall) + gap
export const HERO_TOP_RESERVE = 10;

export function heroFigureSizes(stageW: number, stageH: number) {
  const phone = stageW < 640;
  const reserve = (phone ? HERO_TOP_RESERVE_PHONE : HERO_TOP_RESERVE) + HERO_PILL_BLOCK;
  let midImgH = Math.round(Math.min(285, Math.max(162, stageH * 0.65)));
  let sellerImgH = Math.round(midImgH * 1.16);
  const sellerMax = Math.max(90, Math.floor(stageH - reserve));
  if (sellerImgH > sellerMax) {
    sellerImgH = sellerMax;
    midImgH = Math.round(sellerImgH / 1.16);
  }
  return { midImgH, sellerImgH };
}
