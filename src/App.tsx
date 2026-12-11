import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SignInModal } from './components/SignInModal';
import { AuthModalProvider } from './context/AuthModalContext';
import { CartProvider } from './context/CartContext';
import { AboutPage } from './pages/AboutPage';
import { CartPage } from './pages/CartPage';
import { ContactPage } from './pages/ContactPage';
import { GameDetailsPage } from './pages/GameDetailsPage';
import { GamesStorePage } from './pages/GamesStorePage';
import { HomePage } from './pages/HomePage';
import { OffersPage } from './pages/OffersPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#102A43]">Page Not Found</h1>
      <p className="mt-2 text-sm text-[#486581]">
        The page you are looking for does not exist in Jeswin Game Studio.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
      >
        Return Home
      </Link>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthModalProvider>
        <CartProvider>
          <ScrollManager />
          <div className="flex min-h-screen flex-col bg-white text-[#102A43]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/games" element={<GamesStorePage />} />
                <Route path="/games/:slug" element={<GameDetailsPage />} />
                <Route path="/offers" element={<OffersPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
            <SignInModal />
          </div>
        </CartProvider>
      </AuthModalProvider>
    </BrowserRouter>
  );
}

export default App;
