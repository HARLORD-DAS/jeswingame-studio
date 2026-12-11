import {
  ArrowLeft,
  Calendar,
  Check,
  Cpu,
  HardDrive,
  Monitor,
  ShoppingCart,
  Star,
  Tag,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { GameCard } from '../components/GameCard';
import { PriceDisplay } from '../components/PriceDisplay';
import { useCart } from '../hooks/useCart';
import { GAMES, getGameBySlug } from '../data/games';

export function GameDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const game = slug ? getGameBySlug(slug) : undefined;
  const { addToCart, isInCart } = useCart();

  const [gallerySelection, setGallerySelection] = useState<{ slug: string; index: number }>({
    slug: slug ?? '',
    index: 0,
  });

  const activeImageIndex = gallerySelection.slug === (slug ?? '') ? gallerySelection.index : 0;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!game) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-bold text-[#102A43]">Game Not Found</h1>
        <p className="mt-2 text-sm text-[#486581]">
          The requested title could not be found in the Jeswin Game Studio catalogue.
        </p>
        <Link
          to="/games"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Games Store</span>
        </Link>
      </div>
    );
  }

  const inCart = isInCart(game.id);
  const activeGalleryItem = game.gallery[activeImageIndex] ?? {
    id: game.id,
    image: game.coverImage,
    caption: game.title,
  };

  const relatedGames = GAMES.filter(
    (candidate) => candidate.id !== game.id && candidate.category === game.category,
  )
    .concat(GAMES.filter((candidate) => candidate.id !== game.id && candidate.category !== game.category))
    .slice(0, 3);

  return (
    <div className="bg-[#F3F7FC]/50 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-[#486581]" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#2563EB]">
            Home
          </Link>
          <span>/</span>
          <Link to="/games" className="hover:text-[#2563EB]">
            Games
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#102A43]">{game.title}</span>
        </nav>

        {/* Two-column Hero Detail Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Cover + Gallery + Description + Requirements */}
          <div className="space-y-8 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-[#DCE6F2] bg-white p-3 shadow-xs sm:p-4">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#102A43]">
                <img
                  src={activeGalleryItem.image}
                  alt={activeGalleryItem.caption}
                  className="h-full w-full object-cover"
                />
                {game.discountPercent > 0 && (
                  <span className="absolute left-4 top-4 rounded-xl bg-[#2563EB] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                    {game.discountPercent}% OFF
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between px-1">
                <p className="text-xs font-medium text-[#486581]">{activeGalleryItem.caption}</p>
                <span className="text-xs text-[#627D98]">
                  {activeImageIndex + 1} / {game.gallery.length}
                </span>
              </div>

              {/* Screenshot Thumbnails */}
              <div className="mt-3 grid grid-cols-3 gap-3">
                {game.gallery.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGallerySelection({ slug: slug ?? '', index: idx })}
                    className={`group overflow-hidden rounded-xl border-2 transition ${
                      idx === activeImageIndex
                        ? 'border-[#2563EB] shadow-sm'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-video w-full bg-[#102A43]">
                      <img
                        src={item.image}
                        alt={item.caption}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Description & Tags */}
            <section className="rounded-3xl border border-[#DCE6F2] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-xl font-bold text-[#102A43]">About {game.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#486581] sm:text-base">
                {game.fullDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full border border-[#DCE6F2] bg-[#F3F7FC] px-3 py-1 text-xs font-medium text-[#102A43]"
                  >
                    <Tag className="h-3 w-3 text-[#2563EB]" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </section>

            {/* System Requirements */}
            <section className="rounded-3xl border border-[#DCE6F2] bg-white p-6 shadow-xs sm:p-8">
              <h2 className="text-xl font-bold text-[#102A43]">System Requirements</h2>
              <p className="mt-1 text-xs text-[#627D98]">
                Illustrative hardware specifications for PC play.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-[#DCE6F2] bg-[#F3F7FC] p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#102A43]">
                    <Cpu className="h-4 w-4 text-[#2563EB]" />
                    <span>Minimum</span>
                  </h3>
                  <dl className="mt-3 space-y-2.5 text-xs">
                    <div>
                      <dt className="font-semibold text-[#486581]">OS</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.minimum.os}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#486581]">Processor</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.minimum.processor}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#486581]">Memory</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.minimum.memory}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#486581]">Graphics</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.minimum.graphics}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#486581]">Storage</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.minimum.storage}</dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-2xl border border-[#DCE6F2] bg-white p-5">
                  <h3 className="flex items-center gap-2 text-sm font-bold text-[#102A43]">
                    <HardDrive className="h-4 w-4 text-[#2563EB]" />
                    <span>Recommended</span>
                  </h3>
                  <dl className="mt-3 space-y-2.5 text-xs">
                    <div>
                      <dt className="font-semibold text-[#486581]">OS</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.recommended.os}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#486581]">Processor</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.recommended.processor}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#486581]">Memory</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.recommended.memory}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#486581]">Graphics</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.recommended.graphics}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#486581]">Storage</dt>
                      <dd className="text-[#102A43]">{game.systemRequirements.recommended.storage}</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Purchase & Metadata Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6 rounded-3xl border border-[#DCE6F2] bg-white p-6 shadow-sm sm:p-8">
              <div>
                <Link
                  to={`/games?category=${encodeURIComponent(game.category)}`}
                  className="inline-flex items-center rounded-full bg-[#F3F7FC] px-3 py-1 text-xs font-semibold text-[#2563EB] transition hover:bg-[#E1ECFC]"
                >
                  {game.category}
                </Link>
                <h1 className="mt-3 text-3xl font-extrabold text-[#102A43]">{game.title}</h1>
                <p className="mt-2 text-sm leading-relaxed text-[#486581]">
                  {game.shortDescription}
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-[#F3F7FC] px-4 py-3">
                <div className="flex items-center gap-1.5 text-sm font-bold text-[#102A43]">
                  <Star className="h-4.5 w-4.5 fill-[#2563EB] text-[#2563EB]" />
                  <span>{game.rating.toFixed(1)} / 5.0</span>
                </div>
                <span className="text-xs text-[#486581]">
                  ({game.reviewCount.toLocaleString('en-IN')} demo reviews)
                </span>
              </div>

              <div className="border-y border-[#F0F4F8] py-5">
                <PriceDisplay
                  originalPriceInr={game.originalPriceInr}
                  discountPercent={game.discountPercent}
                  size="lg"
                  showSavings
                />
                {game.discountPercent === 0 && (
                  <p className="mt-1 text-xs text-[#627D98]">
                    Illustrative sample catalogue price in INR
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => addToCart(game.id)}
                  className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition ${
                    inCart
                      ? 'border border-[#2563EB] bg-[#F3F7FC] text-[#2563EB] hover:bg-[#E1ECFC]'
                      : 'bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]'
                  }`}
                >
                  {inCart ? (
                    <>
                      <Check className="h-4.5 w-4.5" />
                      <span>Added to Cart (Add Another)</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4.5 w-4.5" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                {inCart && (
                  <Link
                    to="/cart"
                    className="flex w-full items-center justify-center rounded-xl bg-[#102A43] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#243B53]"
                  >
                    View Shopping Cart
                  </Link>
                )}
              </div>

              {/* Metadata Grid */}
              <dl className="space-y-3 border-t border-[#F0F4F8] pt-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#486581]">Developer</dt>
                  <dd className="text-right font-semibold text-[#102A43]">{game.developer}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-[#486581]">Publisher</dt>
                  <dd className="text-right font-semibold text-[#102A43]">{game.publisher}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-1.5 text-[#486581]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Release Date</span>
                  </dt>
                  <dd className="text-right font-semibold text-[#102A43]">{game.releaseDate}</dd>
                </div>
                <div className="pt-1">
                  <dt className="mb-2 flex items-center gap-1.5 text-[#486581]">
                    <Monitor className="h-3.5 w-3.5" />
                    <span>Platform Compatibility</span>
                  </dt>
                  <dd className="flex flex-wrap gap-2">
                    {game.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-lg border border-[#DCE6F2] bg-[#F3F7FC] px-2.5 py-1 text-xs font-medium text-[#102A43]"
                      >
                        {platform}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Related Games Section */}
        <section className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#102A43]">Related Games</h2>
              <p className="mt-1 text-sm text-[#486581]">
                More titles you might enjoy from the Jeswin Game Studio catalogue.
              </p>
            </div>
            <Link
              to="/games"
              className="text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              Browse All
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedGames.map((rel) => (
              <GameCard key={rel.id} game={rel} viewMode="grid" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
