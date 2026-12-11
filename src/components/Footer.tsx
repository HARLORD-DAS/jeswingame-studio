import { Gamepad2, Globe, Mail, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#DCE6F2] bg-[#102A43] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <Gamepad2 className="h-5 w-5" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-[Poppins] text-base font-extrabold tracking-tight text-white">
                  JESWIN
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
                  Game Studio
                </span>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#BCCCDC]">
              Jeswin Game Studio is a modern gaming marketplace frontend bringing curated digital titles, transparent INR sample pricing, and clean discovery together in one place.
            </p>
            <div className="mt-5 inline-flex items-start gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs text-[#D9E2EC]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
              <span>
                Frontend showcase using mock catalogue data &amp; illustrative INR prices. No real payment processing is performed.
              </span>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
              Marketplace
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D9E2EC]">
              <li>
                <Link to="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/games" className="transition hover:text-white">
                  Games Store
                </Link>
              </li>
              <li>
                <Link to="/offers" className="transition hover:text-white">
                  Offers &amp; Deals
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition hover:text-white">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D9E2EC]">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/games?category=Indie%20Games" className="transition hover:text-white">
                  Indie Showcase
                </Link>
              </li>
              <li>
                <Link to="/games?category=Role%20Playing%20Games%20(RPG)" className="transition hover:text-white">
                  RPG Catalogue
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
              Studio Contact (Placeholders)
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D9E2EC]">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#60A5FA]" />
                <span>[Support Email Placeholder]</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-[#60A5FA]" />
                <span>[Studio Location Placeholder]</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#9FB3C8] sm:flex-row">
          <p>© {CURRENT_YEAR} JESWIN GAME STUDIO. Frontend Marketplace Demonstration.</p>
          <p>All listed prices in INR (₹) are sample catalogue prices.</p>
        </div>
      </div>
    </footer>
  );
}
