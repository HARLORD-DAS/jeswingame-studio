import { ArrowUpDown, Filter, LayoutGrid, List, X } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterSidebar } from '../components/FilterSidebar';
import { GameGrid } from '../components/GameGrid';
import { SearchBar } from '../components/SearchBar';
import { CATEGORIES, GAMES } from '../data/games';
import { useFilteredGames, type PriceRangeFilter } from '../hooks/useGameFilters';
import type { GameCategory, SortOption, ViewMode } from '../types/game';

function parseCategoryParam(param: string | null): GameCategory | 'All' {
  if (!param) return 'All';
  const match = CATEGORIES.find((c) => c.name.toLowerCase() === param.toLowerCase());
  return match ? match.name : 'All';
}

export function GamesStorePage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get('q') ?? '';
  const selectedCategory = parseCategoryParam(searchParams.get('category'));
  const [priceRange, setPriceRange] = useState<PriceRangeFilter>('all');
  const [discountsOnly, setDiscountsOnly] = useState(
    () => searchParams.get('discounts') === 'true',
  );
  const [sortBy, setSortBy] = useState<SortOption>(() => {
    const sort = searchParams.get('sort');
    if (sort === 'price-asc' || sort === 'price-desc' || sort === 'rating' || sort === 'popularity') {
      return sort;
    }
    return 'popularity';
  });
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const handleCategoryChange = (category: GameCategory | 'All') => {
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, { replace: true });
  };

  const handleSearchChange = (value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) {
      next.set('q', value);
    } else {
      next.delete('q');
    }
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setPriceRange('all');
    setDiscountsOnly(false);
    setSortBy('popularity');
    setSearchParams({}, { replace: true });
  };

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (discountsOnly ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const filteredGames = useFilteredGames(GAMES, {
    searchQuery,
    selectedCategory,
    priceRange,
    discountsOnly,
    sortBy,
  });

  return (
    <div className="bg-[#F3F7FC]/60 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Store Header */}
        <div className="mb-8 rounded-3xl border border-[#DCE6F2] bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Jeswin Game Studio Catalogue
              </span>
              <h1 className="mt-1 text-3xl font-extrabold text-[#102A43] sm:text-4xl">
                Games Store
              </h1>
              <p className="mt-1.5 text-sm text-[#486581]">
                Search, filter, and compare titles with illustrative Indian Rupee (INR) sample pricing.
              </p>
            </div>
            <p className="rounded-xl bg-[#F3F7FC] px-4 py-2 text-xs font-medium text-[#486581]">
              Showing <strong className="text-[#102A43]">{filteredGames.length}</strong> of{' '}
              <strong className="text-[#102A43]">{GAMES.length}</strong> titles
            </p>
          </div>

          {/* Toolbar: Search, Sort, View Switcher, Mobile Filter Trigger */}
          <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
            <SearchBar
              value={searchQuery}
              onChange={handleSearchChange}
              className="flex-1"
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6F2] bg-white px-4 py-2.5 text-sm font-semibold text-[#102A43] transition hover:bg-[#F3F7FC] lg:hidden"
              >
                <Filter className="h-4 w-4 text-[#2563EB]" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-xs text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div className="relative flex items-center">
                <ArrowUpDown className="pointer-events-none absolute left-3 h-4 w-4 text-[#486581]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort games"
                  className="rounded-xl border border-[#DCE6F2] bg-white py-2.5 pl-9 pr-8 text-sm font-medium text-[#102A43] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#60A5FA]/35"
                >
                  <option value="popularity">Sort: Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated (Demo)</option>
                </select>
              </div>

              <div
                className="inline-flex rounded-xl border border-[#DCE6F2] bg-[#F3F7FC] p-1"
                role="group"
                aria-label="View mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === 'grid'
                      ? 'bg-white text-[#2563EB] shadow-xs'
                      : 'text-[#486581] hover:text-[#102A43]'
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === 'list'
                      ? 'bg-white text-[#2563EB] shadow-xs'
                      : 'text-[#486581] hover:text-[#102A43]'
                  }`}
                >
                  <List className="h-4 w-4" />
                  <span className="hidden sm:inline">List</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sidebar */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <FilterSidebar
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategoryChange}
                priceRange={priceRange}
                onSelectPriceRange={setPriceRange}
                discountsOnly={discountsOnly}
                onToggleDiscountsOnly={setDiscountsOnly}
                onResetFilters={resetFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>
          </div>

          {/* Mobile Filter Panel */}
          {mobileFiltersOpen && (
            <div className="lg:hidden">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-bold text-[#102A43]">Filter Options</span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]"
                >
                  <X className="h-4 w-4" />
                  <span>Close</span>
                </button>
              </div>
              <FilterSidebar
                selectedCategory={selectedCategory}
                onSelectCategory={(cat) => {
                  handleCategoryChange(cat);
                  setMobileFiltersOpen(false);
                }}
                priceRange={priceRange}
                onSelectPriceRange={setPriceRange}
                discountsOnly={discountsOnly}
                onToggleDiscountsOnly={setDiscountsOnly}
                onResetFilters={resetFilters}
                activeFilterCount={activeFilterCount}
              />
            </div>
          )}

          {/* Games Catalogue Grid/List */}
          <div className="lg:col-span-9">
            <GameGrid
              games={filteredGames}
              viewMode={viewMode}
              onResetFilters={resetFilters}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
