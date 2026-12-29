import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Eye, EyeOff, X } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function AdminModal({ isOpen, onClose, onUnlockAttempt }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      setPassword('');
      setShowPassword(false);
      setError('');
      const focusTimer = setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => clearTimeout(focusTimer);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Please enter the access code.');
      return;
    }

    const success = onUnlockAttempt(password);
    if (success) {
      setPassword('');
      setError('');
      onClose();
    } else {
      setError('Incorrect access code. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="admin-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#060812]/75 px-4 backdrop-blur-md"
        >
          <motion.div
            key="admin-modal-card"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95, y: 8 }
            }
            transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="midnight-glass relative w-full max-w-sm rounded-3xl border border-[#E7C98B]/35 p-6 shadow-[0_28px_70px_rgba(0,0,0,0.7)] sm:p-8"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close access modal"
              className="absolute top-4 right-4 rounded-full p-2 text-[#FFF7E8]/55 transition-colors hover:bg-[#FFF7E8]/10 hover:text-[#FFF7E8] focus-visible:outline-2 focus-visible:outline-[#E7C98B]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#E7C98B]/35 bg-[#E7C98B]/10 text-[#E7C98B]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>

              <h2
                id="admin-modal-title"
                className="text-2xl font-semibold text-[#FFF7E8]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Early Access
              </h2>
              <p className="mt-1.5 text-xs text-[#FFF7E8]/60">
                Enter the private key for temporary preview access.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="relative">
                <label htmlFor="admin-access-input" className="sr-only">
                  Access code
                </label>
                <input
                  ref={inputRef}
                  id="admin-access-input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter access code"
                  autoComplete="off"
                  className="w-full rounded-2xl border border-[#E7C98B]/30 bg-[#080910]/85 py-3 pr-11 pl-4 text-sm text-[#FFF7E8] placeholder:text-[#FFF7E8]/35 focus:border-[#E7C98B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide access code' : 'Show access code'}
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-lg p-1.5 text-[#FFF7E8]/55 transition-colors hover:text-[#E7C98B] focus-visible:outline-2 focus-visible:outline-[#E7C98B]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {error && (
                <p role="alert" className="text-center text-xs text-rose-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-gradient-to-r from-[#FFF7E8] via-[#E7C98B] to-[#D8B77B] py-3 text-xs font-semibold tracking-[0.2em] text-[#090D1C] uppercase shadow-[0_6px_22px_rgba(231,201,139,0.28)] transition-transform hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C98B]"
                style={{ fontFamily: 'var(--font-label)' }}
              >
                Unlock
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
