import { RotateCcw, SlidersHorizontal, Tag } from 'lucide-react';
import { CATEGORIES } from '../data/games';
import type { PriceRangeFilter } from '../hooks/useGameFilters';
import type { GameCategory } from '../types/game';

interface FilterSidebarProps {
  selectedCategory: GameCategory | 'All';
  onSelectCategory: (category: GameCategory | 'All') => void;
  priceRange: PriceRangeFilter;
  onSelectPriceRange: (range: PriceRangeFilter) => void;
  discountsOnly: boolean;
  onToggleDiscountsOnly: (value: boolean) => void;
  onResetFilters: () => void;
  activeFilterCount: number;
}

const PRICE_RANGES: { value: PriceRangeFilter; label: string }[] = [
  { value: 'all', label: 'All Prices' },
  { value: 'under-600', label: 'Under ₹600' },
  { value: '600-1500', label: '₹600 – ₹1,500' },
  { value: '1500-2500', label: '₹1,501 – ₹2,500' },
  { value: 'above-2500', label: 'Above ₹2,500' },
];

export function FilterSidebar({
  selectedCategory,
  onSelectCategory,
  priceRange,
  onSelectPriceRange,
  discountsOnly,
  onToggleDiscountsOnly,
  onResetFilters,
  activeFilterCount,
}: FilterSidebarProps) {
  return (
    <aside className="rounded-2xl border border-[#DCE6F2] bg-white p-5 shadow-xs">
      <div className="flex items-center justify-between border-b border-[#F0F4F8] pb-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#2563EB]" />
          <h2 className="text-base font-bold text-[#102A43]">Filters</h2>
          {activeFilterCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2563EB] px-1.5 text-xs font-semibold text-white">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Special Offers Filter */}
      <div className="border-b border-[#F0F4F8] py-4">
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl bg-[#F3F7FC] px-3.5 py-3 transition hover:bg-[#E8F0FB]">
          <span className="flex items-center gap-2 text-sm font-semibold text-[#102A43]">
            <Tag className="h-4 w-4 text-[#2563EB]" />
            <span>Discounted Games Only</span>
          </span>
          <input
            type="checkbox"
            checked={discountsOnly}
            onChange={(e) => onToggleDiscountsOnly(e.target.checked)}
            className="h-4 w-4 rounded border-[#CBD8E8] text-[#2563EB] focus:ring-[#60A5FA]"
          />
        </label>
      </div>

      {/* Category Filter */}
      <div className="border-b border-[#F0F4F8] py-4">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#486581]">
          Category
        </h3>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
              selectedCategory === 'All'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#102A43] hover:bg-[#F3F7FC] hover:text-[#2563EB]'
            }`}
          >
            <span>All Categories</span>
          </button>
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category.name;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.name)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#102A43] hover:bg-[#F3F7FC] hover:text-[#2563EB]'
                }`}
              >
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="pt-4">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#486581]">
          Price Range (INR)
        </h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const active = priceRange === range.value;
            return (
              <label
                key={range.value}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition ${
                  active
                    ? 'bg-[#F3F7FC] font-semibold text-[#2563EB]'
                    : 'text-[#102A43] hover:bg-[#F3F7FC]'
                }`}
              >
                <input
                  type="radio"
                  name="priceRange"
                  checked={active}
                  onChange={() => onSelectPriceRange(range.value)}
                  className="h-4 w-4 border-[#CBD8E8] text-[#2563EB] focus:ring-[#60A5FA]"
                />
                <span>{range.label}</span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
