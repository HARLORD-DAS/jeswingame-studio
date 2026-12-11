import { createContext } from 'react';
import type { Game } from '../types/game';

export interface HydratedCartItem {
  game: Game;
  quantity: number;
  unitPriceInr: number;
  lineTotalInr: number;
  lineSavingsInr: number;
}

export interface CartContextValue {
  items: HydratedCartItem[];
  totalItems: number;
  subtotalOriginalInr: number;
  totalSavingsInr: number;
  totalInr: number;
  addToCart: (gameId: string, quantity?: number) => void;
  removeFromCart: (gameId: string) => void;
  updateQuantity: (gameId: string, quantity: number) => void;
  clearCart: () => void;
  isInCart: (gameId: string) => boolean;
}

export interface AuthModalContextValue {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  signedInEmail: string | null;
  signInDemo: (email: string) => void;
  signOutDemo: () => void;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);
export const AuthModalContext = createContext<AuthModalContextValue | undefined>(undefined);
