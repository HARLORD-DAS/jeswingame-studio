import { useState, type ReactNode } from 'react';
import { AuthModalContext } from './contextObjects';

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);
  const signInDemo = (email: string) => {
    setSignedInEmail(email);
    setIsOpen(false);
  };
  const signOutDemo = () => setSignedInEmail(null);

  return (
    <AuthModalContext.Provider
      value={{ isOpen, openModal, closeModal, signedInEmail, signInDemo, signOutDemo }}
    >
      {children}
    </AuthModalContext.Provider>
  );
}
