import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { GANG_MEMBERS } from '../data/members';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Six Detailed Individual Member Profiles (no photos mixed inside, no automatic switching).
 * Visitors browse all six introductions naturally, followed by the group finale card.
 */
export default function MemberSpotlight() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="members"
      aria-labelledby="members-heading"
      className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="text-center">
        <p
          className="text-xs font-medium tracking-[0.26em] text-[#E7C98B]/85 uppercase"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          Starring The Six
        </p>
        <h2
          id="members-heading"
          className="text-gold-gradient mt-2 text-3xl font-semibold tracking-tight sm:text-5xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          MEET THE GANG
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#FFF7E8]/70 sm:text-base">
          Six personalities. One unforgettable friendship.
        </p>
      </div>

      {/* All Six Individual Profiles — Natural Scroll Grid, Zero Auto-Switching, Zero Mixed Photos */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-7">
        {GANG_MEMBERS.map((member, index) => (
          <motion.article
            key={member.id}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              delay: reducedMotion ? 0 : (index % 2) * 0.08,
              duration: reducedMotion ? 0.2 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="midnight-glass group relative flex flex-col overflow-hidden rounded-3xl border border-[#E7C98B]/28 p-6 shadow-[0_22px_60px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-[#E7C98B]/55 sm:p-8"
          >
            {/* Subtle top accent highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-75"
              style={{
                background: `linear-gradient(90deg, transparent, ${member.accent}, transparent)`,
              }}
            />

            {/* Soft member accent ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-12 h-44 w-44 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-28"
              style={{ backgroundColor: member.accent }}
            />

            {/* Number Badge */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full border border-[#E7C98B]/30 bg-[#090D1C]/75 px-3.5 py-1 text-[11px] font-medium tracking-[0.2em] uppercase"
                style={{ color: member.accent, fontFamily: 'var(--font-label)' }}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>
                  {member.number} / 0{GANG_MEMBERS.length}
                </span>
              </span>
            </div>

            {/* Name & Creative Title */}
            <div className="relative z-10 mt-5">
              <h3
                className="text-gold-gradient text-3xl font-semibold tracking-tight uppercase sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {member.name}
              </h3>

              <p
                className="mt-1.5 text-base font-medium italic text-[#E7C98B] sm:text-lg"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                &ldquo;{member.title}&rdquo;
              </p>
            </div>

            {/* Complete Personality Description */}
            <p className="relative z-10 mt-4 flex-1 text-sm leading-relaxed text-[#FFF7E8]/85 sm:text-base sm:leading-7">
              {member.description}
            </p>

            {/* Personality Tags */}
            <div className="relative z-10 mt-6 flex flex-wrap gap-2">
              {member.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#E7C98B]/28 bg-[#090D1C]/80 px-3.5 py-1.5 text-xs font-medium text-[#FFF7E8]/90 transition-colors duration-200 group-hover:border-[#E7C98B]/45"
                  style={{ fontFamily: 'var(--font-label)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Group Finale Card */}
      <motion.div
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reducedMotion ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="midnight-glass relative mt-12 overflow-hidden rounded-3xl border border-[#E7C98B]/35 p-7 text-center shadow-[0_28px_75px_rgba(0,0,0,0.6)] sm:p-11"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-56 w-72 -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(231,201,139,0.5), rgba(141,131,199,0.25), transparent 75%)',
          }}
        />

        <p
          className="text-xs font-medium tracking-[0.26em] text-[#E7C98B] uppercase"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          Together As One · 2027
        </p>

        <h3
          className="text-gold-gradient mx-auto mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          SIX PERSONALITIES. ONE UNBREAKABLE CHAOS.
        </h3>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#FFF7E8]/80 sm:text-base">
          Different minds, different personalities, endless memories. Somehow, this crazy little gang became something truly special.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GANG_MEMBERS.map((m) => (
            <div
              key={m.id}
              className="flex flex-col items-center rounded-2xl border border-[#E7C98B]/22 bg-[#090D1C]/75 px-4 py-3.5 text-center"
            >
              <span
                className="text-[10px] font-medium tracking-[0.2em] uppercase"
                style={{ color: m.accent, fontFamily: 'var(--font-label)' }}
              >
                {m.number} · {m.tags[0]}
              </span>
              <span
                className="mt-1 text-lg font-semibold text-[#FFF7E8]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {m.name}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
