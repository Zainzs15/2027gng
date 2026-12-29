import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { fireCelebrationConfetti, triggerCelebrationHaptics } from '../utils/confetti';
import { playCelebrationChime } from '../utils/audio';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function GiftBox({ isMuted, onOpenComplete }) {
  const [isOpening, setIsOpening] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    triggerCelebrationHaptics();
    playCelebrationChime(isMuted);
    fireCelebrationConfetti(reducedMotion);

    const delay = reducedMotion ? 260 : 1250;
    setTimeout(() => {
      onOpenComplete();
    }, delay);
  };

  return (
    <motion.section
      key="gift-reveal"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.55 } }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center"
    >
      {/* Expanding golden light burst on open */}
      <AnimatePresence>
        {isOpening && !reducedMotion && (
          <motion.div
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: [0, 0.9, 0], scale: [0.2, 2.6, 3.4] }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center"
          >
            <div
              className="h-72 w-72 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,247,232,0.85) 0%, rgba(231,201,139,0.45) 38%, transparent 72%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Tag */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E7C98B]/30 bg-[#111A33]/70 px-4 py-1.5 text-xs tracking-[0.2em] text-[#E7C98B] uppercase backdrop-blur-md"
        style={{ fontFamily: 'var(--font-label)' }}
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>IT&apos;S 2027 · FOR THE GANG</span>
      </motion.div>

      <motion.h1
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6 }}
        className="text-gold-gradient max-w-xl text-3xl font-semibold tracking-tight sm:text-5xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        YOUR LITTLE SURPRISE IS HERE
      </motion.h1>

      {/* Interactive Gift Box */}
      <div className="relative mt-10 flex items-center justify-center sm:mt-12">
        {/* Ambient behind-box glow */}
        <motion.div
          aria-hidden="true"
          animate={
            isOpening
              ? { scale: 1.8, opacity: 0.9 }
              : reducedMotion
              ? { opacity: 0.35 }
              : { scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }
          }
          transition={{ duration: 3.5, repeat: isOpening ? 0 : Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute h-56 w-56 rounded-full blur-2xl sm:h-64 sm:w-64"
          style={{
            background:
              'radial-gradient(circle, rgba(231,201,139,0.42) 0%, rgba(141,131,199,0.18) 55%, transparent 75%)',
          }}
        />

        <motion.button
          type="button"
          onClick={handleOpen}
          disabled={isOpening}
          aria-label="Open your New Year 2027 gift"
          whileHover={reducedMotion || isOpening ? undefined : { scale: 1.05, rotate: -1.5 }}
          whileTap={reducedMotion || isOpening ? undefined : { scale: 0.97 }}
          animate={
            isOpening
              ? { scale: [1, 1.07, 1.02] }
              : reducedMotion
              ? undefined
              : { y: [0, -8, 0] }
          }
          transition={
            isOpening
              ? { duration: 0.45 }
              : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="group relative cursor-pointer rounded-3xl p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C98B] disabled:cursor-default"
        >
          {/* Decorative floating sparkles */}
          {!reducedMotion && (
            <>
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1.15, 0.85] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                className="absolute -top-2 left-6 text-[#E7C98B]"
              >
                ✦
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.2, 0.9] }}
                transition={{ duration: 2.9, delay: 0.7, repeat: Infinity }}
                className="absolute top-6 -right-1 text-sm text-[#77BDB9]"
              >
                ✦
              </motion.span>
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [0.3, 0.9, 0.3] }}
                transition={{ duration: 2.1, delay: 1.2, repeat: Infinity }}
                className="absolute bottom-8 -left-2 text-xs text-[#8D83C7]"
              >
                ✦
              </motion.span>
            </>
          )}

          {/* Custom Midnight & Gold SVG Gift Box */}
          <svg
            viewBox="0 0 240 240"
            className="h-52 w-52 drop-shadow-[0_22px_36px_rgba(0,0,0,0.65)] sm:h-64 sm:w-64"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="boxBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#162244" />
                <stop offset="100%" stopColor="#0A1024" />
              </linearGradient>
              <linearGradient id="boxLid" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1D2C56" />
                <stop offset="100%" stopColor="#0E1630" />
              </linearGradient>
              <linearGradient id="goldRibbon" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF7E8" />
                <stop offset="45%" stopColor="#E7C98B" />
                <stop offset="100%" stopColor="#C49A52" />
              </linearGradient>
              <radialGradient id="innerGlow" cx="50%" cy="40%" r="55%">
                <stop offset="0%" stopColor="#FFF7E8" />
                <stop offset="50%" stopColor="#E7C98B" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#E7C98B" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Inner golden light emerging when opening */}
            {isOpening && (
              <motion.ellipse
                cx="120"
                cy="95"
                rx="64"
                ry="34"
                fill="url(#innerGlow)"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1.35 }}
                transition={{ duration: 0.6 }}
              />
            )}

            {/* Box Base */}
            <rect
              x="44"
              y="98"
              width="152"
              height="112"
              rx="14"
              fill="url(#boxBody)"
              stroke="#E7C98B"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            />

            {/* Vertical Gold Ribbon on Base */}
            <rect x="106" y="98" width="28" height="112" fill="url(#goldRibbon)" />
            <rect
              x="44"
              y="146"
              width="152"
              height="18"
              fill="url(#goldRibbon)"
              opacity="0.92"
            />

            {/* Animated Lid + Bow Group */}
            <motion.g
              animate={
                isOpening
                  ? { y: -48, rotate: -11, opacity: 0.15 }
                  : { y: 0, rotate: 0, opacity: 1 }
              }
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '120px 85px' }}
            >
              {/* Lid */}
              <rect
                x="34"
                y="70"
                width="172"
                height="34"
                rx="10"
                fill="url(#boxLid)"
                stroke="#E7C98B"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              {/* Ribbon across lid */}
              <rect x="106" y="70" width="28" height="34" fill="url(#goldRibbon)" />

              {/* Bow Loops */}
              <motion.path
                d="M120 70 C95 36, 62 42, 74 68 C82 78, 108 74, 120 70 Z"
                fill="url(#goldRibbon)"
                animate={isOpening ? { scale: 1.08, x: -4 } : undefined}
              />
              <motion.path
                d="M120 70 C145 36, 178 42, 166 68 C158 78, 132 74, 120 70 Z"
                fill="url(#goldRibbon)"
                animate={isOpening ? { scale: 1.08, x: 4 } : undefined}
              />
              {/* Bow Center Knot */}
              <circle cx="120" cy="68" r="10" fill="#FFF7E8" stroke="#D8B77B" strokeWidth="2.5" />
            </motion.g>
          </svg>

          {/* OPEN ME Pill */}
          <div className="mt-4 flex justify-center">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-[#E7C98B]/60 bg-[#111A33]/90 px-6 py-2.5 text-sm font-semibold tracking-[0.22em] text-[#E7C98B] shadow-[0_0_25px_rgba(231,201,139,0.22)] transition-all group-hover:bg-[#E7C98B] group-hover:text-[#090D1C]"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              {isOpening ? 'OPENING...' : 'OPEN ME'}
            </span>
          </div>
        </motion.button>
      </div>

      <p className="mt-6 text-xs tracking-wider text-[#FFF7E8]/55">
        Tap the gift box to unwrap your 2027 surprise
      </p>
    </motion.section>
  );
}
