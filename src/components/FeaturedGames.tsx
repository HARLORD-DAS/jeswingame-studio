import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Game } from '../types/game';
import { GameCard } from './GameCard';

interface FeaturedGamesProps {
  games: Game[];
}

export function FeaturedGames({ games }: FeaturedGamesProps) {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Handpicked Catalogue
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
              Featured Games
            </h2>
            <p className="mt-1.5 text-sm text-[#486581]">
              Flagship titles with illustrative sample INR pricing across our top genres.
            </p>
          </div>
          <Link
            to="/games"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
          >
            <span>Browse all games</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {games.slice(0, 6).map((game) => (
            <GameCard key={game.id} game={game} viewMode="grid" />
          ))}
        </div>
      </div>
    </section>
  );
}
