import { ArrowRight, CheckCircle2, Info, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { formatINR } from '../utils/currency';
import { CartItem } from './CartItem';

export function ShoppingCart() {
  const {
    items,
    totalItems,
    subtotalOriginalInr,
    totalSavingsInr,
    totalInr,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [demoConfirmed, setDemoConfirmed] = useState(false);

  if (demoConfirmed) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#DCE6F2] bg-white p-8 text-center shadow-sm sm:p-12">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3F7FC] text-[#2563EB]">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-[#102A43]">
          Demo Order Preview Confirmed
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-[#486581]">
          Thank you for testing the Jeswin Game Studio shopping cart demonstration. No payment was processed and no personal or financial data was collected.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={() => setDemoConfirmed(false)}
            className="rounded-xl border border-[#DCE6F2] bg-white px-6 py-3 text-sm font-semibold text-[#102A43] transition hover:bg-[#F3F7FC]"
          >
            Return to Cart
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#CBD8E8] bg-[#F3F7FC] px-6 py-16 text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#2563EB] shadow-xs">
          <ShoppingBag className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-xl font-bold text-[#102A43]">Your cart is currently empty</h2>
        <p className="mt-2 max-w-md text-sm text-[#486581]">
          Explore the Jeswin Game Studio catalogue to add featured titles, indie classics, or seasonal offers to your cart.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/offers"
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE6F2] bg-white px-6 py-3 text-sm font-semibold text-[#102A43] transition hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            <span>View Offers</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-8">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-[#486581]">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#627D98] transition hover:text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear Cart</span>
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <CartItem
              key={item.game.id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        <div className="pt-2">
          <Link
            to="/games"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition hover:text-[#1D4ED8]"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="lg:col-span-4">
        <div className="sticky top-24 rounded-2xl border border-[#DCE6F2] bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#102A43]">Order Summary</h2>
          <p className="mt-1 text-xs text-[#627D98]">
            Illustrative INR pricing • Frontend cart demo
          </p>

          <dl className="mt-6 space-y-3 border-b border-[#F0F4F8] pb-5 text-sm">
            <div className="flex items-center justify-between text-[#486581]">
              <dt>Catalogue Subtotal</dt>
              <dd className="font-semibold text-[#102A43] tabular-nums">
                {formatINR(subtotalOriginalInr)}
              </dd>
            </div>

            {totalSavingsInr > 0 && (
              <div className="flex items-center justify-between text-[#2563EB]">
                <dt>Promotional Discount</dt>
                <dd className="font-semibold tabular-nums">-{formatINR(totalSavingsInr)}</dd>
              </div>
            )}

            <div className="flex items-center justify-between text-[#486581]">
              <dt>Digital Delivery</dt>
              <dd className="font-semibold text-[#102A43]">Included (Demo)</dd>
            </div>
          </dl>

          <div className="mt-5 flex items-center justify-between">
            <span className="text-base font-bold text-[#102A43]">Total (INR)</span>
            <span className="text-2xl font-extrabold text-[#102A43] tabular-nums">
              {formatINR(totalInr)}
            </span>
          </div>

          <div className="mt-5 rounded-xl border border-[#DCE6F2] bg-[#F3F7FC] p-3.5 text-xs leading-relaxed text-[#486581]">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>
                <strong>Demonstration Checkout:</strong> This interface simulates cart totals only. No real payment information is collected or processed.
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              clearCart();
              setDemoConfirmed(true);
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1D4ED8]"
          >
            <span>Preview Demo Checkout</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
