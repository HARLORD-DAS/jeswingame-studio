import { ArrowRight, Flame, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CategoryCard } from '../components/CategoryCard';
import { FeaturedGames } from '../components/FeaturedGames';
import { HeroSection } from '../components/HeroSection';
import { OfferBanner } from '../components/OfferBanner';
import { CATEGORIES, GAMES } from '../data/games';
import { formatINR } from '../utils/currency';
import { getDiscountedPrice } from '../utils/pricing';

export function HomePage() {
  const featuredGames = GAMES.filter((game) => game.isFeatured);
  const trendingGames = GAMES.filter((game) => game.isTrending);

  return (
    <div>
      <HeroSection />

      <FeaturedGames games={featuredGames} />

      {/* Popular Categories */}
      <section id="categories" className="bg-[#F3F7FC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Explore By Genre
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
                Popular Categories
              </h2>
              <p className="mt-1.5 text-sm text-[#486581]">
                Browse eight curated genres to find experiences tailored to your playstyle.
              </p>
            </div>
            <Link
              to="/games"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
            >
              <span>View full catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => {
              const count = GAMES.filter((g) => g.category === category.name).length;
              return <CategoryCard key={category.id} category={category} gameCount={count} />;
            })}
          </div>
        </div>
      </section>

      {/* Trending Games */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                <Flame className="h-3.5 w-3.5" />
                <span>Community Favourites</span>
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
                Trending Games
              </h2>
              <p className="mt-1.5 text-sm text-[#486581]">
                Popular picks with sample ratings and illustrative INR storefront prices.
              </p>
            </div>
            <Link
              to="/games?sort=popularity"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
            >
              <span>Explore trending</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trendingGames.slice(0, 8).map((game) => {
              const effectivePrice = getDiscountedPrice(
                game.originalPriceInr,
                game.discountPercent,
              );
              return (
                <article
                  key={game.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA] hover:shadow-md"
                >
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
                      <span className="absolute left-2.5 top-2.5 rounded-md bg-[#2563EB] px-2 py-0.5 text-[11px] font-semibold text-white">
                        -{game.discountPercent}%
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-medium text-[#486581]">
                          {game.category}
                        </span>
                        <span
                          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#102A43]"
                          title="Sample demo rating"
                        >
                          <Star className="h-3.5 w-3.5 fill-[#2563EB] text-[#2563EB]" />
                          <span>{game.rating.toFixed(1)}</span>
                          <span className="text-[10px] font-normal text-[#627D98]">(Demo)</span>
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-base font-bold text-[#102A43] transition group-hover:text-[#2563EB]">
                        {game.title}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F0F4F8] pt-3">
                      <span className="text-base font-bold text-[#102A43] tabular-nums">
                        {formatINR(effectivePrice)}
                      </span>
                      <Link
                        to={`/games/${game.slug}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#F3F7FC] px-3 py-1.5 text-xs font-semibold text-[#2563EB] transition hover:bg-[#2563EB] hover:text-white"
                      >
                        <span>Explore</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <OfferBanner />
    </div>
  );
}
