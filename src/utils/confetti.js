import confetti from 'canvas-confetti';

const CELEBRATION_COLORS = ['#E7C98B', '#D8B77B', '#FFF7E8', '#8D83C7', '#77BDB9'];

/**
 * Triggers a tasteful, GPU-friendly celebration confetti burst.
 * Capped particle count and short duration so mobile devices stay smooth.
 */
export function fireCelebrationConfetti(reducedMotion = false) {
  if (reducedMotion || typeof window === 'undefined') return;

  try {
    // Central champagne & gold burst
    confetti({
      particleCount: 55,
      spread: 72,
      startVelocity: 38,
      decay: 0.92,
      scalar: 0.95,
      origin: { y: 0.58 },
      colors: CELEBRATION_COLORS,
      disableForReducedMotion: true,
    });

    // Subtle side accents shortly after
    setTimeout(() => {
      confetti({
        particleCount: 28,
        angle: 60,
        spread: 52,
        startVelocity: 32,
        origin: { x: 0.15, y: 0.65 },
        colors: CELEBRATION_COLORS,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 28,
        angle: 120,
        spread: 52,
        startVelocity: 32,
        origin: { x: 0.85, y: 0.65 },
        colors: CELEBRATION_COLORS,
        disableForReducedMotion: true,
      });
    }, 220);
  } catch {
    // Fail silently if canvas-confetti cannot initialize
  }
}

/**
 * Safe mobile vibration helper.
 */
export function triggerCelebrationHaptics() {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([100, 50, 150, 50, 200]);
    }
  } catch {
    // Unsupported browsers (including iOS Safari) silently ignore
  }
}
