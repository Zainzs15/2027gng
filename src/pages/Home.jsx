import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import BackgroundEffects from '../components/BackgroundEffects';
import SoundToggle from '../components/SoundToggle';
import AdminModal from '../components/AdminModal';
import LockScreen from '../components/LockScreen';
import GiftBox from '../components/GiftBox';
import Celebration from '../components/Celebration';
import { usePakistanTime } from '../hooks/usePakistanTime';
import { useAdminAccess } from '../hooks/useAdminAccess';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { fireCelebrationConfetti, triggerCelebrationHaptics } from '../utils/confetti';
import { playCelebrationChime, SOUND_STORAGE_KEY } from '../utils/audio';

export default function Home() {
  const { nowMs, countdown, isUnlocked, isDevPreview, syncStatus } = usePakistanTime();
  const { isAdminUnlocked, justGranted, attemptUnlock } = useAdminAccess();
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isGiftOpened, setIsGiftOpened] = useState(false);
  const [isMuted, setIsMuted] = useLocalStorage(SOUND_STORAGE_KEY, true);
  const [celebrationBoost, setCelebrationBoost] = useState(false);
  const reducedMotion = useReducedMotion();

  const effectiveUnlocked = isUnlocked || isAdminUnlocked;

  // If temporary access expires or is revoked before official unlock, reset gift state
  useEffect(() => {
    if (!effectiveUnlocked && isGiftOpened) {
      setIsGiftOpened(false);
    }
  }, [effectiveUnlocked, isGiftOpened]);

  const handleGiftOpenComplete = useCallback(() => {
    setIsGiftOpened(true);
    setCelebrationBoost(true);
    setTimeout(() => setCelebrationBoost(false), 2600);
  }, []);

  const handleReplayCelebration = useCallback(() => {
    fireCelebrationConfetti(reducedMotion);
    triggerCelebrationHaptics();
    playCelebrationChime(isMuted);
    setCelebrationBoost(true);
    setTimeout(() => setCelebrationBoost(false), 2200);
  }, [isMuted, reducedMotion]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <BackgroundEffects celebrationBoost={celebrationBoost} />
      <SoundToggle
        isMuted={isMuted}
        onToggle={setIsMuted}
        onSecretTrigger={() => setIsAdminModalOpen(true)}
      />

      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onUnlockAttempt={attemptUnlock}
      />

      {/* Subtle Temporary Access Granted Toast */}
      <AnimatePresence>
        {justGranted && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="status"
            aria-live="polite"
            className="fixed top-16 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#E7C98B]/45 bg-[#111A33]/90 px-4 py-1.5 text-xs font-medium tracking-wider text-[#E7C98B] shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-md"
            style={{ fontFamily: 'var(--font-label)' }}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Temporary Access Granted</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dev-only indicator when ?preview=1 is active */}
      {isDevPreview && (
        <div
          className="fixed top-4 left-4 z-50 rounded-full border border-[#77BDB9]/40 bg-[#090D1C]/85 px-3 py-1 text-[10px] tracking-wider text-[#77BDB9] backdrop-blur-md sm:top-auto sm:bottom-4 sm:text-[11px]"
          style={{ fontFamily: 'var(--font-label)' }}
        >
          DEV PREVIEW
        </div>
      )}

      <AnimatePresence mode="wait">
        {!effectiveUnlocked ? (
          <LockScreen
            key="locked"
            countdown={countdown}
            nowMs={nowMs}
            syncStatus={syncStatus}
          />
        ) : !isGiftOpened ? (
          <GiftBox
            key="gift"
            isMuted={isMuted}
            onOpenComplete={handleGiftOpenComplete}
          />
        ) : (
          <Celebration
            key="celebration"
            onReplayCelebration={handleReplayCelebration}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
