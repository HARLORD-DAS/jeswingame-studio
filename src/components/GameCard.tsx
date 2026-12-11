import { Check, Eye, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import type { Game, ViewMode } from '../types/game';
import { PriceDisplay } from './PriceDisplay';

interface GameCardProps {
  game: Game;
  viewMode?: ViewMode;
}

export function GameCard({ game, viewMode = 'grid' }: GameCardProps) {
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(game.id);

  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-xs transition duration-200 hover:border-[#60A5FA] hover:shadow-md sm:flex-row">
        <Link
          to={`/games/${game.slug}`}
          className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#102A43] sm:w-64 md:w-72"
        >
          <img
            src={game.coverImage}
            alt={game.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          {game.discountPercent > 0 && (
            <span className="absolute left-3 top-3 rounded-lg bg-[#2563EB] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
              Save {game.discountPercent}%
            </span>
          )}
        </Link>

        <div className="flex flex-1 flex-col justify-between gap-4 p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-[#F3F7FC] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                {game.category}
              </span>
              <span
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#102A43]"
                title="Sample rating"
              >
                <Star className="h-3.5 w-3.5 fill-[#2563EB] text-[#2563EB]" />
                <span>{game.rating.toFixed(1)}</span>
                <span className="font-normal text-[#627D98]">(Demo)</span>
              </span>
            </div>

            <Link to={`/games/${game.slug}`} className="mt-2 block">
              <h3 className="text-lg font-bold text-[#102A43] transition group-hover:text-[#2563EB]">
                {game.title}
              </h3>
            </Link>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#486581]">
              {game.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F0F4F8] pt-4">
            <PriceDisplay
              originalPriceInr={game.originalPriceInr}
              discountPercent={game.discountPercent}
              size="md"
            />
            <div className="flex items-center gap-2.5">
              <Link
                to={`/games/${game.slug}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE6F2] bg-white px-3.5 py-2 text-xs font-semibold text-[#102A43] transition hover:border-[#2563EB] hover:bg-[#F3F7FC] hover:text-[#2563EB]"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Details</span>
              </Link>
              <button
                type="button"
                onClick={() => addToCart(game.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  inCart
                    ? 'border border-[#2563EB] bg-[#F3F7FC] text-[#2563EB] hover:bg-[#E1ECFC]'
                    : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                }`}
              >
                {inCart ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
                <span>{inCart ? 'In Cart' : 'Add to Cart'}</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA] hover:shadow-lg">
      <Link
        to={`/games/${game.slug}`}
        className="relative aspect-video w-full overflow-hidden bg-[#102A43]"
      >
        <img
          src={game.coverImage}
          alt={game.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {game.discountPercent > 0 && (
          <span className="absolute left-3 top-3 rounded-lg bg-[#2563EB] px-2.5 py-1 text-xs font-semibold text-white shadow-sm">
            {game.discountPercent}% OFF
          </span>
        )}
        <span
          className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-xs font-semibold text-[#102A43] shadow-xs backdrop-blur-xs"
          title="Sample rating"
        >
          <Star className="h-3.5 w-3.5 fill-[#2563EB] text-[#2563EB]" />
          <span>{game.rating.toFixed(1)}</span>
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#F3F7FC] px-2.5 py-0.5 text-xs font-semibold text-[#2563EB]">
            {game.category}
          </span>
          <Link to={`/games/${game.slug}`} className="mt-2.5 block">
            <h3 className="text-lg font-bold text-[#102A43] transition group-hover:text-[#2563EB]">
              {game.title}
            </h3>
          </Link>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#486581]">
            {game.shortDescription}
          </p>
        </div>

        <div className="mt-5 space-y-4 border-t border-[#F0F4F8] pt-4">
          <PriceDisplay
            originalPriceInr={game.originalPriceInr}
            discountPercent={game.discountPercent}
            size="md"
          />
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to={`/games/${game.slug}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE6F2] bg-white px-3 py-2.5 text-xs font-semibold text-[#102A43] transition hover:border-[#2563EB] hover:bg-[#F3F7FC] hover:text-[#2563EB]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>View Details</span>
            </Link>
            <button
              type="button"
              onClick={() => addToCart(game.id)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                inCart
                  ? 'border border-[#2563EB] bg-[#F3F7FC] text-[#2563EB] hover:bg-[#E1ECFC]'
                  : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
              }`}
            >
              {inCart ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
              <span>{inCart ? 'In Cart' : 'Add to Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
