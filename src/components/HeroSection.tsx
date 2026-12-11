import { ArrowRight, ShieldCheck, Sparkles, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HERO_BANNER_IMAGE } from '../data/games';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F3F7FC] via-white to-[#EAF2FD] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6F2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Jeswin Game Studio • Digital Storefront Showcase</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              LEVEL UP YOUR GAMING EXPERIENCE
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#486581] sm:text-lg">
              Discover your next adventure. Explore premium games, exciting collections, and gaming experiences at Jeswin Game Studio.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/games"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
              >
                <span>Explore Games</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/offers"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6F2] bg-white px-6 py-3.5 text-sm font-semibold text-[#102A43] shadow-xs transition hover:border-[#2563EB] hover:bg-[#F3F7FC] hover:text-[#2563EB]"
              >
                <Tag className="h-4 w-4 text-[#2563EB]" />
                <span>Discover Offers</span>
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#DCE6F2] pt-6 sm:max-w-md">
              <div>
                <p className="text-xl font-bold text-[#102A43]">15+</p>
                <p className="text-xs text-[#486581]">Curated Titles</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#102A43]">8</p>
                <p className="text-xs text-[#486581]">Game Genres</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#2563EB]">₹ INR</p>
                <p className="text-xs text-[#486581]">Sample Catalogue</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#DCE6F2] bg-[#102A43] shadow-xl">
              <div className="aspect-video w-full overflow-hidden">
                <img
                  src={HERO_BANNER_IMAGE}
                  alt="Jeswin Game Studio featured gaming hardware and studio visual"
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A43]/75 via-[#102A43]/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#102A43]/80 px-4 py-3 text-white backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-white">Interactive Demo Storefront</p>
                    <p className="text-[11px] text-[#BFDBFE]">
                      Illustrative INR pricing • No live payment processing
                    </p>
                  </div>
                </div>
                <Link
                  to="/games"
                  className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  View Store
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
