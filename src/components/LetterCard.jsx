import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import MemberBadges from './MemberBadges';
import { useReducedMotion } from '../hooks/useReducedMotion';

const LETTER_PARAGRAPHS = [
  'Another year, another chapter, and six people who made countless moments worth remembering.',
  "From random conversations and endless jokes to unforgettable memories, I'm grateful that we have each other.",
  'May this year be blessed by Allah, and may our gang grow, and our friendship grow stronger.',
  "Here's to more laughter, more adventures, more memories, and another year of being The Gang.",
  'Happy New Year 2027! ❤️',
];

export default function LetterCard() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {/* Warm golden glow behind the paper */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.2rem] opacity-35 blur-2xl"
          style={{
            background:
              'radial-gradient(circle at 50% 30%, rgba(231,201,139,0.42), rgba(141,131,199,0.14), transparent 75%)',
          }}
        />

        {/* Envelope Pocket Rim */}
        <div className="mx-auto mb-2 h-3 w-[88%] rounded-t-2xl border-x border-t border-[#E7C98B]/30 bg-[#111A33]/80" />

        {/* Textured Letter Paper */}
        <article className="letter-paper relative overflow-hidden rounded-2xl border border-[#D8B77B]/60 px-6 py-9 text-[#1C1E2B] shadow-[0_28px_70px_rgba(0,0,0,0.6)] sm:rounded-3xl sm:px-12 sm:py-14">
          <Sparkles
            aria-hidden="true"
            className="absolute top-6 right-6 h-5 w-5 text-[#B5893C]/55"
          />

          <header className="text-center">
            <p
              className="text-xs font-medium tracking-[0.26em] text-[#8C682B] uppercase"
              style={{ fontFamily: 'var(--font-label)' }}
            >
              Midnight Letter · 2027
            </p>
            <h2
              id="letter-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#111A33] sm:text-4xl md:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Our Gang Letter
            </h2>
            <p
              className="mt-2 text-base font-medium italic text-[#6B5022] sm:text-lg"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Wishing our gang a Happy New Year 2027
            </p>
            <div className="mx-auto mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[#B5893C]/60 to-transparent" />
          </header>

          <div className="mx-auto mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-[#25283A] sm:text-lg sm:leading-8">
            {LETTER_PARAGRAPHS.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  delay: reducedMotion ? 0 : 0.08 * index,
                  duration: 0.55,
                }}
                className={
                  index === LETTER_PARAGRAPHS.length - 1
                    ? 'pt-2 text-center text-xl font-semibold text-[#111A33] sm:text-2xl'
                    : ''
                }
                style={
                  index === LETTER_PARAGRAPHS.length - 1
                    ? { fontFamily: 'var(--font-display)' }
                    : undefined
                }
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <MemberBadges />
        </article>
      </motion.div>
    </section>
  );
}
