import { ArrowRight, Check, Percent, ShoppingCart, Sparkles, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PriceDisplay } from '../components/PriceDisplay';
import { useCart } from '../hooks/useCart';
import { GAMES, SPECIAL_COLLECTIONS, getGameById } from '../data/games';
import { formatINR } from '../utils/currency';
import { getSavingsAmount } from '../utils/pricing';

export function OffersPage() {
  const { addToCart, isInCart } = useCart();
  const discountedGames = GAMES.filter((game) => game.discountPercent > 0).sort(
    (a, b) => b.discountPercent - a.discountPercent,
  );

  const topDeal = discountedGames[0];
  const totalCatalogueSavings = discountedGames.reduce(
    (sum, game) => sum + getSavingsAmount(game.originalPriceInr, game.discountPercent),
    0,
  );

  return (
    <div className="bg-[#F3F7FC]/60 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Featured Offer Hero */}
        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#102A43] via-[#1B3B6F] to-[#2563EB] p-8 text-white shadow-lg sm:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#BFDBFE]">
                <Percent className="h-3.5 w-3.5" />
                <span>Offers &amp; Seasonal Discounts</span>
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Curated Deals Across Top PC &amp; Console Titles
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#DBEAFE] sm:text-base">
                Save up to 40% across {discountedGames.length} discounted titles with total sample catalogue savings of{' '}
                <strong className="text-white">{formatINR(totalCatalogueSavings)}</strong>.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#discounted-titles"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#102A43] transition hover:bg-[#F3F7FC]"
                >
                  <span>Browse Discounted Titles</span>
                  <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                </a>
                <Link
                  to="/games?discounts=true"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <span>Open in Store Filter</span>
                </Link>
              </div>
            </div>

            {topDeal && (
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md lg:col-span-5">
                <div className="flex items-center justify-between text-xs font-semibold text-[#BFDBFE]">
                  <span>FEATURED OFFER SPOTLIGHT</span>
                  <span className="rounded-md bg-[#2563EB] px-2 py-0.5 text-white">
                    -{topDeal.discountPercent}%
                  </span>
                </div>
                <div className="mt-3 aspect-video overflow-hidden rounded-xl bg-[#102A43]">
                  <img
                    src={topDeal.coverImage}
                    alt={topDeal.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-white">{topDeal.title}</h2>
                    <p className="text-xs text-[#DBEAFE]">
                      Save {formatINR(getSavingsAmount(topDeal.originalPriceInr, topDeal.discountPercent))}
                    </p>
                  </div>
                  <Link
                    to={`/games/${topDeal.slug}`}
                    className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#102A43] transition hover:bg-[#F3F7FC]"
                  >
                    View Offer
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Discounted Games Grid */}
        <section id="discounted-titles" className="mt-14">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Active Sample Savings
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
              Discounted Games
            </h2>
            <p className="mt-1.5 text-sm text-[#486581]">
              Compare original and discounted INR prices along with instant per-title savings.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {discountedGames.map((game) => {
              const inCart = isInCart(game.id);
              return (
                <article
                  key={game.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-xs transition hover:border-[#60A5FA] hover:shadow-md"
                >
                  <Link
                    to={`/games/${game.slug}`}
                    className="relative aspect-video w-full overflow-hidden bg-[#102A43]"
                  >
                    <img
                      src={game.coverImage}
                      alt={game.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-lg bg-[#2563EB] px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                      <Tag className="h-3 w-3" />
                      <span>{game.discountPercent}% OFF</span>
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-xs font-semibold text-[#2563EB]">{game.category}</span>
                      <Link to={`/games/${game.slug}`} className="mt-1 block">
                        <h3 className="text-lg font-bold text-[#102A43] hover:text-[#2563EB]">
                          {game.title}
                        </h3>
                      </Link>
                      <p className="mt-1.5 line-clamp-2 text-sm text-[#486581]">
                        {game.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 space-y-4 border-t border-[#F0F4F8] pt-4">
                      <PriceDisplay
                        originalPriceInr={game.originalPriceInr}
                        discountPercent={game.discountPercent}
                        size="md"
                        showSavings
                      />

                      <div className="grid grid-cols-2 gap-2.5">
                        <Link
                          to={`/games/${game.slug}`}
                          className="inline-flex items-center justify-center rounded-xl border border-[#DCE6F2] px-3 py-2.5 text-xs font-semibold text-[#102A43] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                        >
                          View Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => addToCart(game.id)}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                            inCart
                              ? 'border border-[#2563EB] bg-[#F3F7FC] text-[#2563EB]'
                              : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                          }`}
                        >
                          {inCart ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <ShoppingCart className="h-3.5 w-3.5" />
                          )}
                          <span>{inCart ? 'In Cart' : 'Add to Cart'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Special Collections */}
        <section className="mt-16">
          <div className="mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Themed Picks</span>
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
              Special Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SPECIAL_COLLECTIONS.map((collection) => {
              const collectionGames = collection.gameIds
                .map((id) => getGameById(id))
                .filter((g): g is NonNullable<typeof g> => Boolean(g));

              return (
                <div
                  key={collection.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#DCE6F2] bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F3F7FC] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                        {collection.badge}
                      </span>
                      <span className="rounded-full bg-[#102A43] px-3 py-1 text-xs font-semibold text-white">
                        {collection.discountLabel}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#102A43]">{collection.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#486581]">
                      {collection.subtitle}
                    </p>

                    <div className="mt-5 space-y-2.5">
                      {collectionGames.map((g) => (
                        <Link
                          key={g.id}
                          to={`/games/${g.slug}`}
                          className="flex items-center gap-3 rounded-xl border border-[#F0F4F8] bg-[#F3F7FC]/60 p-2.5 transition hover:border-[#60A5FA] hover:bg-[#F3F7FC]"
                        >
                          <img
                            src={g.coverImage}
                            alt={g.title}
                            className="h-11 w-16 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#102A43]">
                              {g.title}
                            </p>
                            <p className="text-xs text-[#486581]">{g.category}</p>
                          </div>
                          {g.discountPercent > 0 && (
                            <span className="rounded bg-[#2563EB] px-2 py-0.5 text-[11px] font-semibold text-white">
                              -{g.discountPercent}%
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
