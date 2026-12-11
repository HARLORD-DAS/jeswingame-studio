import { useCallback, useMemo, type ReactNode } from 'react';
import { getGameById } from '../data/games';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CartEntry } from '../types/game';
import { getDiscountedPrice } from '../utils/pricing';
import { CartContext, type CartContextValue, type HydratedCartItem } from './contextObjects';

const CART_STORAGE_KEY = 'jeswin_game_studio_cart_v1';

export function CartProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] = useLocalStorage<CartEntry[]>(CART_STORAGE_KEY, []);

  const addToCart = useCallback(
    (gameId: string, quantity = 1) => {
      if (!getGameById(gameId)) return;
      setEntries((prev) => {
        const existing = prev.find((entry) => entry.gameId === gameId);
        if (existing) {
          return prev.map((entry) =>
            entry.gameId === gameId
              ? { ...entry, quantity: Math.min(10, entry.quantity + quantity) }
              : entry,
          );
        }
        return [...prev, { gameId, quantity: Math.max(1, quantity) }];
      });
    },
    [setEntries],
  );

  const removeFromCart = useCallback(
    (gameId: string) => {
      setEntries((prev) => prev.filter((entry) => entry.gameId !== gameId));
    },
    [setEntries],
  );

  const updateQuantity = useCallback(
    (gameId: string, quantity: number) => {
      if (quantity <= 0) {
        setEntries((prev) => prev.filter((entry) => entry.gameId !== gameId));
        return;
      }
      setEntries((prev) =>
        prev.map((entry) =>
          entry.gameId === gameId ? { ...entry, quantity: Math.min(10, quantity) } : entry,
        ),
      );
    },
    [setEntries],
  );

  const clearCart = useCallback(() => setEntries([]), [setEntries]);

  const value = useMemo<CartContextValue>(() => {
    const items: HydratedCartItem[] = entries
      .map((entry) => {
        const game = getGameById(entry.gameId);
        if (!game) return null;
        const unitPriceInr = getDiscountedPrice(game.originalPriceInr, game.discountPercent);
        const lineTotalInr = unitPriceInr * entry.quantity;
        const lineSavingsInr = (game.originalPriceInr - unitPriceInr) * entry.quantity;
        return {
          game,
          quantity: entry.quantity,
          unitPriceInr,
          lineTotalInr,
          lineSavingsInr,
        };
      })
      .filter((item): item is HydratedCartItem => item !== null);

    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
    const subtotalOriginalInr = items.reduce(
      (acc, item) => acc + item.game.originalPriceInr * item.quantity,
      0,
    );
    const totalSavingsInr = items.reduce((acc, item) => acc + item.lineSavingsInr, 0);
    const totalInr = items.reduce((acc, item) => acc + item.lineTotalInr, 0);

    return {
      items,
      totalItems,
      subtotalOriginalInr,
      totalSavingsInr,
      totalInr,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      isInCart: (gameId: string) => items.some((item) => item.game.id === gameId),
    };
  }, [entries, addToCart, removeFromCart, updateQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
