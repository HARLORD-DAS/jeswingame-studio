import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function OfferBanner() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#102A43] via-[#1E3A8A] to-[#2563EB] px-6 py-10 text-white shadow-lg sm:px-12 sm:py-14">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#BFDBFE]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Seasonal Storefront Showcase</span>
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                BIG GAMING DEALS ARE HERE!
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#DBEAFE] sm:text-base">
                Save up to 40% on selected blockbuster RPGs, open-world adventures, and indie favorites with sample promotional pricing in INR.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/offers"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#102A43] shadow-sm transition hover:bg-[#F3F7FC]"
              >
                <span>Explore Deals</span>
                <ArrowRight className="h-4 w-4 text-[#2563EB]" />
              </Link>
            </div>
          </div>

          <div
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-[#60A5FA]/15 blur-2xl"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
