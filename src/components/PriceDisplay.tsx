import { formatINR } from '../utils/currency';
import { getDiscountedPrice, getSavingsAmount } from '../utils/pricing';

interface PriceDisplayProps {
  originalPriceInr: number;
  discountPercent: number;
  size?: 'sm' | 'md' | 'lg';
  showSavings?: boolean;
}

export function PriceDisplay({
  originalPriceInr,
  discountPercent,
  size = 'md',
  showSavings = false,
}: PriceDisplayProps) {
  const hasDiscount = discountPercent > 0;
  const finalPrice = getDiscountedPrice(originalPriceInr, discountPercent);
  const savings = getSavingsAmount(originalPriceInr, discountPercent);

  const priceSizeClass =
    size === 'lg'
      ? 'text-2xl sm:text-3xl font-bold'
      : size === 'sm'
        ? 'text-base font-bold'
        : 'text-lg font-bold';

  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-2">
        {hasDiscount && (
          <span className="inline-flex items-center rounded-md bg-[#2563EB] px-2 py-0.5 text-xs font-semibold text-white">
            -{discountPercent}%
          </span>
        )}
        <span className={`${priceSizeClass} text-[#102A43] tabular-nums`}>
          {formatINR(finalPrice)}
        </span>
        {hasDiscount && (
          <span className="text-sm text-[#627D98] line-through tabular-nums">
            {formatINR(originalPriceInr)}
          </span>
        )}
      </div>
      {showSavings && hasDiscount && savings > 0 && (
        <span className="text-xs font-medium text-[#2563EB]">
          You save {formatINR(savings)} (Sample price)
        </span>
      )}
    </div>
  );
}
