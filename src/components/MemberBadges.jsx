import { motion } from 'framer-motion';
import { GANG_MEMBERS } from '../data/members';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function MemberBadges() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="mt-8 border-t border-[#D8B77B]/30 pt-6">
      <p
        className="mb-4 text-center text-[11px] font-medium tracking-[0.24em] text-[#6E5631]/80 uppercase"
        style={{ fontFamily: 'var(--font-label)' }}
      >
        Forever Signed · The Six
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        {GANG_MEMBERS.map((member, index) => (
          <motion.span
            key={member.id}
            initial={reducedMotion ? false : { opacity: 0, y: 10, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: reducedMotion ? 0 : 0.06 * index, duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D8B77B]/60 bg-white/65 px-4 py-1.5 text-sm font-medium text-[#1A1D2D] shadow-sm backdrop-blur-sm"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: member.accent }}
            />
            <span>{member.name}</span>
          </motion.span>
        ))}
      </div>
    </div>
  );
}
