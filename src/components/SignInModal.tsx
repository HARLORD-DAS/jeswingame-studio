import { Lock, Mail, ShieldCheck, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useAuthModal } from '../hooks/useAuthModal';

export function SignInModal() {
  const { isOpen, closeModal, signInDemo } = useAuthModal();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid demonstration email address.');
      return;
    }
    if (password.trim().length < 4) {
      setError('Please enter at least 4 characters for the demo password.');
      return;
    }
    setError('');
    signInDemo(email.trim());
    setEmail('');
    setPassword('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-[#DCE6F2] bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close sign in dialog"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#486581] transition hover:bg-[#F3F7FC] hover:text-[#102A43]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F7FC] px-3 py-1 text-xs font-semibold text-[#2563EB]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Frontend Account Preview</span>
          </span>
          <h2 id="signin-modal-title" className="mt-3 text-xl font-bold text-[#102A43]">
            Sign in to Jeswin Game Studio
          </h2>
          <p className="mt-1 text-sm text-[#486581]">
            Demonstration sign-in interface — no credentials are transmitted or stored remotely.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="demo-email" className="mb-1.5 block text-xs font-semibold text-[#102A43]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#627D98]" />
              <input
                id="demo-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="player@example.com"
                className="w-full rounded-xl border border-[#DCE6F2] py-2.5 pl-10 pr-4 text-sm text-[#102A43] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#60A5FA]/35"
              />
            </div>
          </div>

          <div>
            <label htmlFor="demo-password" className="mb-1.5 block text-xs font-semibold text-[#102A43]">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#627D98]" />
              <input
                id="demo-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter demo password"
                className="w-full rounded-xl border border-[#DCE6F2] py-2.5 pl-10 pr-4 text-sm text-[#102A43] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#60A5FA]/35"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            Sign In (Demo)
          </button>
        </form>
      </div>
    </div>
  );
}
