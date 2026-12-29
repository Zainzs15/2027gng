import { useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { playSoftSparkle } from '../utils/audio';

const SECRET_CLICK_WINDOW_MS = 1400;
const SECRET_CLICK_TARGET = 3;

export default function SoundToggle({ isMuted, onToggle, onSecretTrigger }) {
  const clickCountRef = useRef(0);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleClick = () => {
    const nextMuted = !isMuted;
    onToggle(nextMuted);
    if (!nextMuted) {
      playSoftSparkle(false);
    }

    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    clickCountRef.current += 1;
    if (clickCountRef.current >= SECRET_CLICK_TARGET) {
      clickCountRef.current = 0;
      onSecretTrigger?.();
    } else {
      resetTimerRef.current = setTimeout(() => {
        clickCountRef.current = 0;
      }, SECRET_CLICK_WINDOW_MS);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isMuted ? 'Unmute celebration chimes' : 'Mute celebration chimes'}
      aria-pressed={!isMuted}
      title={isMuted ? 'Sound muted — click to enable subtle chimes' : 'Sound enabled — click to mute'}
      className="fixed top-4 right-4 z-50 flex items-center gap-2 rounded-full border border-[#E7C98B]/30 bg-[#090D1C]/80 px-3.5 py-2 text-xs font-medium tracking-wide text-[#FFF7E8] backdrop-blur-md transition-all hover:border-[#E7C98B]/60 hover:bg-[#111A33]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7C98B] sm:top-5 sm:right-6"
      style={{ fontFamily: 'var(--font-label)' }}
    >
      {isMuted ? (
        <>
          <VolumeX className="h-4 w-4 text-[#D8B77B]/80" aria-hidden="true" />
          <span className="hidden sm:inline text-[#FFF7E8]/75">Sound Off</span>
        </>
      ) : (
        <>
          <Volume2 className="h-4 w-4 text-[#E7C98B]" aria-hidden="true" />
          <span className="hidden sm:inline text-[#E7C98B]">Sound On</span>
        </>
      )}
    </button>
  );
}
