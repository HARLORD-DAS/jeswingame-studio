import { useMemo } from 'react';
import type { Game, GameCategory, SortOption } from '../types/game';
import { getEffectiveGamePrice } from '../utils/pricing';

export type PriceRangeFilter = 'all' | 'under-600' | '600-1500' | '1500-2500' | 'above-2500';

export interface GameFilterState {
  searchQuery: string;
  selectedCategory: GameCategory | 'All';
  priceRange: PriceRangeFilter;
  discountsOnly: boolean;
  sortBy: SortOption;
}

export function matchesPriceRange(priceInr: number, range: PriceRangeFilter): boolean {
  switch (range) {
    case 'under-600':
      return priceInr < 600;
    case '600-1500':
      return priceInr >= 600 && priceInr <= 1500;
    case '1500-2500':
      return priceInr > 1500 && priceInr <= 2500;
    case 'above-2500':
      return priceInr > 2500;
    case 'all':
    default:
      return true;
  }
}

export function useFilteredGames(games: Game[], filters: GameFilterState): Game[] {
  return useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();

    const filtered = games.filter((game) => {
      if (query) {
        const matchesTitle = game.title.toLowerCase().includes(query);
        const matchesCategory = game.category.toLowerCase().includes(query);
        const matchesTags = game.tags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesTitle && !matchesCategory && !matchesTags) {
          return false;
        }
      }

      if (filters.selectedCategory !== 'All' && game.category !== filters.selectedCategory) {
        return false;
      }

      if (filters.discountsOnly && game.discountPercent <= 0) {
        return false;
      }

      const effectivePrice = getEffectiveGamePrice(game);
      if (!matchesPriceRange(effectivePrice, filters.priceRange)) {
        return false;
      }

      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return getEffectiveGamePrice(a) - getEffectiveGamePrice(b);
        case 'price-desc':
          return getEffectiveGamePrice(b) - getEffectiveGamePrice(a);
        case 'rating':
          return b.rating - a.rating || b.popularityScore - a.popularityScore;
        case 'popularity':
        default:
          return b.popularityScore - a.popularityScore;
      }
    });
  }, [games, filters]);
}
