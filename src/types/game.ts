export type GameCategory =
  | 'Action'
  | 'Adventure'
  | 'Racing'
  | 'Sports'
  | 'Strategy'
  | 'Simulation'
  | 'Role Playing Games (RPG)'
  | 'Indie Games';

export type Platform = 'PC (Windows)' | 'PlayStation 5' | 'Xbox Series X|S' | 'Steam Deck' | 'macOS';

export interface SystemRequirements {
  minimum: {
    os: string;
    processor: string;
    memory: string;
    graphics: string;
    storage: string;
  };
  recommended: {
    os: string;
    processor: string;
    memory: string;
    graphics: string;
    storage: string;
  };
}

export interface GameGalleryItem {
  id: string;
  image: string;
  caption: string;
}

export interface Game {
  id: string;
  slug: string;
  title: string;
  category: GameCategory;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  gallery: GameGalleryItem[];
  originalPriceInr: number;
  discountPercent: number; // 0 if no discount
  rating: number; // Sample rating out of 5
  reviewCount: number; // Sample review count
  popularityScore: number; // 1-100 for popularity sorting
  isFeatured: boolean;
  isTrending: boolean;
  platforms: Platform[];
  developer: string;
  publisher: string;
  releaseDate: string;
  tags: string[];
  systemRequirements: SystemRequirements;
}

export interface CategoryInfo {
  id: string;
  name: GameCategory;
  shortLabel: string;
  description: string;
  iconName: string;
}

export interface SpecialCollection {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  discountLabel: string;
  gameIds: string[];
}

export interface CartEntry {
  gameId: string;
  quantity: number;
}

export type SortOption = 'popularity' | 'price-asc' | 'price-desc' | 'rating';
export type ViewMode = 'grid' | 'list';
