import { Link } from 'react-router-dom';
import { ShoppingCart } from '../components/ShoppingCart';

export function CartPage() {
  return (
    <div className="bg-[#F3F7FC]/60 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="mb-4 flex items-center gap-2 text-xs font-medium text-[#486581]" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-[#2563EB]">
            Home
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#102A43]">Shopping Cart</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-[#102A43] sm:text-4xl">Shopping Cart</h1>
          <p className="mt-1.5 text-sm text-[#486581]">
            Review your selected titles, adjust quantities, and inspect sample totals in Indian Rupees (INR).
          </p>
        </div>

        <ShoppingCart />
      </div>
    </div>
  );
}
