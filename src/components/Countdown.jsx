import { AnimatePresence, motion } from 'framer-motion';
import { padTwo } from '../utils/timeUtils';
import { useReducedMotion } from '../hooks/useReducedMotion';

function TimeUnit({ value, label }) {
  const reducedMotion = useReducedMotion();
  const formatted = padTwo(value);

  return (
    <div className="midnight-glass group relative flex flex-col items-center justify-center rounded-2xl border border-[#E7C98B]/25 px-3 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#E7C98B]/50 sm:rounded-3xl sm:px-6 sm:py-6 md:px-8 md:py-7">
      {/* Subtle top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#E7C98B]/50 to-transparent"
      />

      <div className="relative flex h-12 min-w-[3.2rem] items-center justify-center overflow-hidden sm:h-16 sm:min-w-[4.5rem] md:h-20 md:min-w-[5.5rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            initial={reducedMotion ? { opacity: 1 } : { y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { y: -12, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0.05 : 0.28, ease: 'easeOut' }}
            className="text-gold-gradient tabular-nums text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>

      <span
        className="mt-2 text-[10px] font-medium tracking-[0.22em] text-[#E7C98B]/80 uppercase sm:text-xs"
        style={{ fontFamily: 'var(--font-label)' }}
      >
        {label}
      </span>
    </div>
  );
}

export default function Countdown({ countdown }) {
  const { days, hours, minutes, seconds } = countdown;

  return (
    <div
      role="timer"
      aria-live="polite"
      aria-label={`Countdown to 2027: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
      className="mx-auto grid w-full max-w-2xl grid-cols-4 gap-2.5 sm:gap-4 md:gap-5"
    >
      <TimeUnit value={days} label="Days" />
      <TimeUnit value={hours} label="Hours" />
      <TimeUnit value={minutes} label="Minutes" />
      <TimeUnit value={seconds} label="Seconds" />
    </div>
  );
}
