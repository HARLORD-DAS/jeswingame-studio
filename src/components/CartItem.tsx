import { Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { HydratedCartItem } from '../context/contextObjects';
import { formatINR } from '../utils/currency';

interface CartItemProps {
  item: HydratedCartItem;
  onUpdateQuantity: (gameId: string, quantity: number) => void;
  onRemove: (gameId: string) => void;
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  const { game, quantity, unitPriceInr, lineTotalInr } = item;

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#DCE6F2] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="flex items-center gap-4">
        <Link
          to={`/games/${game.slug}`}
          className="h-20 w-32 shrink-0 overflow-hidden rounded-xl bg-[#102A43]"
        >
          <img
            src={game.coverImage}
            alt={game.title}
            className="h-full w-full object-cover"
          />
        </Link>

        <div>
          <span className="inline-block rounded-full bg-[#F3F7FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
            {game.category}
          </span>
          <Link to={`/games/${game.slug}`} className="mt-1 block">
            <h3 className="text-base font-bold text-[#102A43] transition hover:text-[#2563EB]">
              {game.title}
            </h3>
          </Link>
          <div className="mt-1 flex items-center gap-2 text-xs text-[#486581]">
            <span className="font-semibold text-[#102A43] tabular-nums">
              {formatINR(unitPriceInr)}
            </span>
            {game.discountPercent > 0 && (
              <>
                <span className="line-through text-[#627D98] tabular-nums">
                  {formatINR(game.originalPriceInr)}
                </span>
                <span className="rounded bg-[#2563EB]/10 px-1.5 py-0.5 font-semibold text-[#2563EB]">
                  -{game.discountPercent}%
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-[#F0F4F8] pt-3 sm:border-t-0 sm:pt-0">
        <div className="inline-flex items-center rounded-xl border border-[#DCE6F2] bg-[#F3F7FC] p-1">
          <button
            type="button"
            onClick={() => onUpdateQuantity(game.id, quantity - 1)}
            aria-label={`Decrease quantity for ${game.title}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#102A43] transition hover:bg-white hover:text-[#2563EB]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span
            className="min-w-8 text-center text-sm font-bold text-[#102A43] tabular-nums"
            aria-label="Quantity"
          >
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => onUpdateQuantity(game.id, quantity + 1)}
            aria-label={`Increase quantity for ${game.title}`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-[#102A43] transition hover:bg-white hover:text-[#2563EB]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="text-right">
          <p className="text-base font-bold text-[#102A43] tabular-nums">
            {formatINR(lineTotalInr)}
          </p>
          <button
            type="button"
            onClick={() => onRemove(game.id)}
            className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#627D98] transition hover:text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove</span>
          </button>
        </div>
      </div>
    </div>
  );
}
