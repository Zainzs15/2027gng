import { motion } from 'framer-motion';
import { Lock, Sparkles, Clock } from 'lucide-react';
import Countdown from './Countdown';
import { formatPakistanClock } from '../utils/timeUtils';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function LockScreen({ countdown, nowMs, syncStatus }) {
  const reducedMotion = useReducedMotion();
  const pktClock = formatPakistanClock(nowMs);

  return (
    <motion.section
      key="lock-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={
        reducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              scale: 1.04,
              filter: 'blur(8px)',
              transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
            }
      }
      transition={{ duration: 0.7 }}
      className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16 text-center sm:px-6"
    >
      {/* Lock Indicator Pill */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#E7C98B]/35 bg-[#111A33]/70 px-4 py-2 shadow-[0_0_24px_rgba(231,201,139,0.14)] backdrop-blur-md"
      >
        <motion.span
          animate={
            reducedMotion
              ? undefined
              : {
                  opacity: [0.65, 1, 0.65],
                  scale: [1, 1.08, 1],
                }
          }
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E7C98B]/15 text-[#E7C98B]"
        >
          <Lock className="h-3 w-3" aria-hidden="true" />
        </motion.span>
        <span
          className="text-[11px] font-medium tracking-[0.22em] text-[#E7C98B] uppercase sm:text-xs"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          SEALED UNTIL 2027
        </span>
      </motion.div>

      {/* Main Heading */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="max-w-3xl"
      >
        <h1
          className="text-gold-gradient text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          NEW YEAR IS COMING
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-base font-light leading-relaxed text-[#FFF7E8]/80 sm:text-lg">
          Something special is waiting for <span className="font-medium text-[#E7C98B]">The Gang</span>.
        </p>
      </motion.div>

      {/* Countdown */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.7 }}
        className="mt-10 w-full sm:mt-12"
      >
        <Countdown countdown={countdown} />
      </motion.div>

      {/* Footer Metadata: Made for The Gang + PKT Sync Indicator */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.7 }}
        className="mt-10 flex flex-col items-center gap-3 sm:mt-12"
      >
        <div className="inline-flex items-center gap-2 text-sm text-[#FFF7E8]/75">
          <Sparkles className="h-4 w-4 text-[#E7C98B]" aria-hidden="true" />
          <span>Made especially for The Gang</span>
        </div>

        <div
          className="inline-flex items-center gap-2 rounded-full border border-[#FFF7E8]/10 bg-[#090D1C]/60 px-3.5 py-1.5 text-xs text-[#FFF7E8]/60"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          <Clock className="h-3.5 w-3.5 text-[#77BDB9]" aria-hidden="true" />
          <span>
            PKT {pktClock || 'Asia/Karachi'} ·{' '}
            {syncStatus === 'synced'
              ? 'Network time verified'
              : syncStatus === 'syncing'
              ? 'Synchronizing PKT...'
              : 'Device clock fallback'}
          </span>
        </div>
      </motion.div>
    </motion.section>
  );
}
