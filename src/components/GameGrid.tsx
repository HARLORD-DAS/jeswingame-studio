import { Gamepad2, RotateCcw } from 'lucide-react';
import type { Game, ViewMode } from '../types/game';
import { GameCard } from './GameCard';
import { LoadingSkeleton } from './LoadingSkeleton';

interface GameGridProps {
  games: Game[];
  viewMode: ViewMode;
  isLoading?: boolean;
  onResetFilters?: () => void;
}

export function GameGrid({
  games,
  viewMode,
  isLoading = false,
  onResetFilters,
}: GameGridProps) {
  if (isLoading) {
    return <LoadingSkeleton count={6} />;
  }

  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD8E8] bg-[#F3F7FC] px-6 py-16 text-center">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#2563EB] shadow-xs">
          <Gamepad2 className="h-7 w-7" />
        </span>
        <h3 className="mt-4 text-lg font-bold text-[#102A43]">No matching games found</h3>
        <p className="mt-1.5 max-w-md text-sm text-[#486581]">
          Try adjusting your search keywords, selected category, or price range filter to discover more titles.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset all filters</span>
          </button>
        )}
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="flex flex-col gap-4">
        {games.map((game) => (
          <GameCard key={game.id} game={game} viewMode="list" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {games.map((game) => (
        <GameCard key={game.id} game={game} viewMode="grid" />
      ))}
    </div>
  );
}
