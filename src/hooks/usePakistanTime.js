import { useState, useEffect } from 'react';
import {
  TARGET_TIMESTAMP_MS,
  getCountdownParts,
} from '../utils/timeUtils';

/**
 * Provides a truly live Pakistan Standard Time (Asia/Karachi) reference
 * driven dynamically by JavaScript's Date.now() on a clean 1-second interval.
 * Both the displayed PKT clock and the New Year 2027 countdown share the exact same nowMs.
 *
 * Also supports ?preview=1 strictly when import.meta.env.DEV is true.
 */
export function usePakistanTime() {
  const isDevPreview =
    import.meta.env.DEV &&
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === '1';

  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    let intervalId = null;

    const updateNow = () => {
      setNowMs(Date.now());
    };

    // Align the first tick to the next second boundary, then update every 1 second
    const msUntilNextSecond = 1000 - (Date.now() % 1000);
    const alignTimer = setTimeout(() => {
      updateNow();
      intervalId = setInterval(updateNow, 1000);
    }, msUntilNextSecond);

    // Refresh immediately when returning to the tab (mobile/desktop sleep recovery)
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        updateNow();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearTimeout(alignTimer);
      if (intervalId) clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  const remainingMs = Math.max(0, TARGET_TIMESTAMP_MS - nowMs);
  const countdown = getCountdownParts(remainingMs);
  const isUnlocked = isDevPreview || countdown.isComplete;

  return {
    nowMs,
    remainingMs,
    countdown,
    isUnlocked,
    isDevPreview,
    syncStatus: 'live',
  };
}
