import { motion } from 'framer-motion';
import { ChevronDown, PartyPopper, Sparkles } from 'lucide-react';
import LetterCard from './LetterCard';
import GangGallery from './GangGallery';
import MemberSpotlight from './MemberSpotlight';
import { GANG_MEMBERS } from '../data/members';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Celebration({ onReplayCelebration }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      key="celebration-experience"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="relative z-10 pb-16"
    >
      {/* Celebration Hero Header */}
      <header className="relative flex min-h-[72vh] flex-col items-center justify-center px-4 pt-20 pb-10 text-center sm:pt-28">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#E7C98B]/35 bg-[#111A33]/75 px-4 py-1.5 text-xs tracking-[0.24em] text-[#E7C98B] uppercase backdrop-blur-md"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>THE GANG · MIDNIGHT EDITION</span>
        </motion.div>

        <motion.h1
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.7 }}
          className="text-gold-gradient mt-6 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl md:text-8xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          HAPPY NEW YEAR 2027
        </motion.h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-[#FFF7E8]/80 sm:text-lg"
        >
          Six friends, one unforgettable chapter. Explore our letter, gallery, and the six personalities of The Gang at your own pace.
        </motion.p>

        {/* Natural scroll hint & optional Replay Celebration */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10 flex flex-col items-center gap-5"
        >
          {onReplayCelebration && (
            <button
              type="button"
              onClick={onReplayCelebration}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E7C98B]/40 bg-[#111A33]/75 px-5 py-2.5 text-xs font-medium tracking-[0.2em] text-[#E7C98B] uppercase backdrop-blur-md transition-all hover:bg-[#E7C98B] hover:text-[#090D1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C98B]"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              <PartyPopper className="h-3.5 w-3.5 transition-transform group-hover:scale-110" aria-hidden="true" />
              <span>Replay Celebration</span>
            </button>
          )}

          <a
            href="#letter"
            aria-label="Scroll to the friendship letter"
            className="inline-flex flex-col items-center gap-1.5 text-[11px] tracking-[0.22em] text-[#E7C98B]/70 uppercase transition-colors hover:text-[#E7C98B] focus-visible:outline-2 focus-visible:outline-[#E7C98B]"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            <span>Explore</span>
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </header>

      <main>
        <LetterCard />
        <GangGallery />
        <MemberSpotlight />
      </main>

      <footer className="mx-auto max-w-4xl border-t border-[#E7C98B]/15 px-4 pt-10 text-center">
        <p
          className="text-xs tracking-[0.2em] text-[#E7C98B]/80 uppercase"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          THE GANG · HAPPY NEW YEAR 2027
        </p>
        <p className="mt-2 text-xs text-[#FFF7E8]/50">
          {GANG_MEMBERS.map((m) => m.name).join(' · ')}
        </p>
      </footer>
    </motion.div>
  );
}
