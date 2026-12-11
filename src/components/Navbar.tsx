import { Gamepad2, LogOut, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuthModal } from '../hooks/useAuthModal';
import { useCart } from '../hooks/useCart';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [navQuery, setNavQuery] = useState('');
  const { totalItems } = useCart();
  const { openModal, signedInEmail, signOutDemo } = useAuthModal();
  const navigate = useNavigate();

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = navQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/games?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/games');
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-[#2563EB] font-semibold' : 'text-[#102A43] hover:text-[#2563EB]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE6F2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 text-[#102A43] transition hover:text-[#2563EB]"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#102A43] text-white shadow-xs">
            <Gamepad2 className="h-5 w-5 text-[#60A5FA]" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-[Poppins] text-sm font-extrabold tracking-tight text-[#102A43] sm:text-base">
              JESWIN
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2563EB]">
              Game Studio
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/games" className={navLinkClass}>
            Games
          </NavLink>
          <Link
            to="/#categories"
            className="text-sm font-medium text-[#102A43] transition-colors hover:text-[#2563EB]"
          >
            Categories
          </Link>
          <NavLink to="/offers" className={navLinkClass}>
            Offers
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Action Icons & Sign In */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Toggle search bar"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#102A43] transition hover:border-[#DCE6F2] hover:bg-[#F3F7FC] hover:text-[#2563EB]"
          >
            <Search className="h-4.5 w-4.5" />
          </button>

          <Link
            to="/cart"
            aria-label={`Shopping cart with ${totalItems} items`}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-[#102A43] transition hover:border-[#DCE6F2] hover:bg-[#F3F7FC] hover:text-[#2563EB]"
          >
            <ShoppingCart className="h-4.5 w-4.5" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2563EB] px-1 text-[11px] font-bold text-white shadow-xs">
                {totalItems}
              </span>
            )}
          </Link>

          {signedInEmail ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#F3F7FC] px-3 py-1.5 text-xs font-semibold text-[#102A43]">
                <User className="h-3.5 w-3.5 text-[#2563EB]" />
                <span className="max-w-[120px] truncate">{signedInEmail}</span>
              </span>
              <button
                type="button"
                onClick={signOutDemo}
                aria-label="Sign out"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE6F2] text-[#486581] transition hover:bg-[#F3F7FC] hover:text-[#102A43]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={openModal}
              className="hidden items-center gap-1.5 rounded-xl bg-[#102A43] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2563EB] sm:inline-flex"
            >
              <User className="h-3.5 w-3.5" />
              <span>Sign In</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE6F2] text-[#102A43] transition hover:bg-[#F3F7FC] hover:text-[#2563EB] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Navbar Search Bar */}
      {searchOpen && (
        <div className="border-t border-[#DCE6F2] bg-[#F3F7FC] px-4 py-3 sm:px-6 lg:px-8">
          <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-3xl items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#486581]" />
              <input
                type="search"
                value={navQuery}
                onChange={(e) => setNavQuery(e.target.value)}
                placeholder="Search games in Jeswin Game Studio (e.g., GTA V, Hades, RPG)..."
                autoFocus
                className="w-full rounded-xl border border-[#DCE6F2] bg-white py-2.5 pl-10 pr-4 text-sm text-[#102A43] placeholder-[#627D98] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#60A5FA]/35"
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="border-t border-[#DCE6F2] bg-white px-4 py-4 lg:hidden"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col space-y-1">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-[#F3F7FC] font-semibold text-[#2563EB]' : 'text-[#102A43] hover:bg-[#F3F7FC]'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/games"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-[#F3F7FC] font-semibold text-[#2563EB]' : 'text-[#102A43] hover:bg-[#F3F7FC]'
                }`
              }
            >
              Games
            </NavLink>
            <Link
              to="/#categories"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#102A43] hover:bg-[#F3F7FC]"
            >
              Categories
            </Link>
            <NavLink
              to="/offers"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-[#F3F7FC] font-semibold text-[#2563EB]' : 'text-[#102A43] hover:bg-[#F3F7FC]'
                }`
              }
            >
              Offers
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-[#F3F7FC] font-semibold text-[#2563EB]' : 'text-[#102A43] hover:bg-[#F3F7FC]'
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive ? 'bg-[#F3F7FC] font-semibold text-[#2563EB]' : 'text-[#102A43] hover:bg-[#F3F7FC]'
                }`
              }
            >
              Contact
            </NavLink>
          </div>

          <div className="mt-4 border-t border-[#F0F4F8] pt-4 sm:hidden">
            {signedInEmail ? (
              <div className="flex items-center justify-between rounded-xl bg-[#F3F7FC] px-3.5 py-2.5">
                <span className="truncate text-xs font-semibold text-[#102A43]">
                  Signed in: {signedInEmail}
                </span>
                <button
                  type="button"
                  onClick={signOutDemo}
                  className="text-xs font-semibold text-[#2563EB]"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openModal();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#102A43] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <User className="h-4 w-4" />
                <span>Sign In (Demo)</span>
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
