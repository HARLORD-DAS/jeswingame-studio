import { Compass, Eye, Gamepad2, Layers, ShieldCheck, Sparkles, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="bg-white">
      {/* Corporate Header */}
      <section className="border-b border-[#DCE6F2] bg-gradient-to-b from-[#F3F7FC] to-white py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F2] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>Our Story &amp; Platform</span>
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl">
            About Jeswin Game Studio
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-[#486581] sm:text-lg">
            Jeswin Game Studio is a gaming-focused digital platform designed to bring exciting gaming experiences together in one place. Our goal is to make discovering and exploring games simple, accessible, and enjoyable.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-[#DCE6F2] bg-[#F3F7FC] p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-xs">
                <Eye className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-[#102A43]">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#486581] sm:text-base">
                To build a trusted, thoughtfully curated digital marketplace where players across India and beyond can discover memorable games without clutter, distraction, or confusing navigation.
              </p>
            </div>

            <div className="rounded-3xl border border-[#DCE6F2] bg-white p-8 shadow-xs">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#102A43] text-white shadow-xs">
                <Target className="h-6 w-6 text-[#60A5FA]" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-[#102A43]">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#486581] sm:text-base">
                To present high-quality titles with transparent Indian Rupee (INR) catalogue pricing, clear system requirement breakdowns, and clean genre organization so every player finds their next favorite adventure effortlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="bg-[#F3F7FC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Platform Pillars
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
              What We Offer
            </h2>
            <p className="mt-2 text-sm text-[#486581]">
              Every touchpoint in Jeswin Game Studio is built around clarity, speed, and curated variety.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Layers,
                title: 'Curated Multi-Genre Store',
                desc: 'Eight distinct categories spanning Action, Adventure, Racing, Sports, Strategy, Simulation, RPG, and Indie Games.',
              },
              {
                icon: Compass,
                title: 'Smart Discovery Tools',
                desc: 'Instant title search, price-range filters, discount toggles, and grid or list views tailored to how you browse.',
              },
              {
                icon: Sparkles,
                title: 'Transparent INR Pricing',
                desc: 'Consistent Indian Rupee formatting and clear discount savings across featured bundles and offers.',
              },
              {
                icon: ShieldCheck,
                title: 'Detailed Game Specs',
                desc: 'Dedicated title pages featuring galleries, platform compatibility, and clear minimum & recommended specs.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#DCE6F2] bg-white p-6 shadow-xs"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F7FC] text-[#2563EB]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#102A43]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#486581]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#DCE6F2] bg-white p-8 shadow-xs sm:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Our Commitment
                </span>
                <h2 className="mt-1 text-2xl font-bold text-[#102A43] sm:text-3xl">
                  Why Choose Us
                </h2>
                <ul className="mt-6 space-y-4 text-sm text-[#486581] sm:text-base">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                      ✓
                    </span>
                    <span>
                      <strong className="text-[#102A43]">Clean, distraction-free storefront:</strong>{' '}
                      Designed with crisp typography and balanced blue-and-white visual hierarchy.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                      ✓
                    </span>
                    <span>
                      <strong className="text-[#102A43]">Responsive across every screen:</strong>{' '}
                      Seamless browsing from desktop monitors to tablets and mobile phones.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                      ✓
                    </span>
                    <span>
                      <strong className="text-[#102A43]">Built for player clarity:</strong>{' '}
                      Instant cart persistence, clear pricing breakdowns, and curated themed collections.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-[#102A43] p-8 text-white lg:col-span-5">
                <Users className="h-8 w-8 text-[#60A5FA]" />
                <h3 className="mt-4 text-xl font-bold">Ready to Explore?</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#D9E2EC]">
                  Browse our complete catalogue of sample titles or get in touch with our team via the Contact page.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/games"
                    className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                  >
                    Explore Games
                  </Link>
                  <Link
                    to="/contact"
                    className="rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
