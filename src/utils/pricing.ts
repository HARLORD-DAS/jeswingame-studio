import type { Game } from '../types/game';

export function getDiscountedPrice(originalPriceInr: number, discountPercent: number): number {
  if (!discountPercent || discountPercent <= 0) {
    return originalPriceInr;
  }
  return Math.round(originalPriceInr * (1 - discountPercent / 100));
}

export function getSavingsAmount(originalPriceInr: number, discountPercent: number): number {
  const current = getDiscountedPrice(originalPriceInr, discountPercent);
  return Math.max(0, originalPriceInr - current);
}

export function getEffectiveGamePrice(game: Pick<Game, 'originalPriceInr' | 'discountPercent'>): number {
  return getDiscountedPrice(game.originalPriceInr, game.discountPercent);
}
