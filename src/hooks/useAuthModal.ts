import { useContext } from 'react';
import { AuthModalContext, type AuthModalContextValue } from '../context/contextObjects';

export function useAuthModal(): AuthModalContextValue {
  const ctx = useContext(AuthModalContext);
  if (!ctx) {
    throw new Error('useAuthModal must be used within an AuthModalProvider');
  }
  return ctx;
}
