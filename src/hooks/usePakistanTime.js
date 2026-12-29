import { useState, useEffect, useRef, useCallback } from 'react';
import {
  TARGET_TIMESTAMP_MS,
  fetchNetworkTimestampMs,
  getCountdownParts,
} from '../utils/timeUtils';

const RESYNC_INTERVAL_MS = 5 * 60 * 1000; // Re-sync every 5 minutes

/**
 * Synchronizes with Pakistan Standard Time (Asia/Karachi) using network time
 * + performance.now() monotonic drift tracking, with Date.now() fallback.
 *
 * Also supports ?preview=1 strictly when import.meta.env.DEV is true.
 */
export function usePakistanTime() {
  const isDevPreview =
    import.meta.env.DEV &&
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === '1';

  // Monotonic reference: server/base timestamp + performance.now() at sync moment
  const syncRef = useRef({
    baseTimestampMs: Date.now(),
    perfAtSync: typeof performance !== 'undefined' ? performance.now() : 0,
    isNetworkSynced: false,
  });

  const getNowMs = useCallback(() => {
    const perfNow = typeof performance !== 'undefined' ? performance.now() : 0;
    const elapsed = Math.max(0, perfNow - syncRef.current.perfAtSync);
    return syncRef.current.baseTimestampMs + elapsed;
  }, []);

  const [nowMs, setNowMs] = useState(() => getNowMs());
  const [syncStatus, setSyncStatus] = useState('syncing'); // 'syncing' | 'synced' | 'fallback'

  const performSync = useCallback(async () => {
    const networkTs = await fetchNetworkTimestampMs(4000);
    const perfNow = typeof performance !== 'undefined' ? performance.now() : 0;

    if (networkTs !== null) {
      syncRef.current = {
        baseTimestampMs: networkTs,
        perfAtSync: perfNow,
        isNetworkSynced: true,
      };
      setSyncStatus('synced');
      setNowMs(networkTs);
    } else {
      syncRef.current = {
        baseTimestampMs: Date.now(),
        perfAtSync: perfNow,
        isNetworkSynced: false,
      };
      setSyncStatus('fallback');
      setNowMs(Date.now());
    }
  }, []);

  useEffect(() => {
    performSync();

    const resyncTimer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        performSync();
      }
    }, RESYNC_INTERVAL_MS);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        performSync();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(resyncTimer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [performSync]);

  useEffect(() => {
    const tick = () => {
      setNowMs(getNowMs());
    };
    const intervalId = setInterval(tick, 250);
    return () => clearInterval(intervalId);
  }, [getNowMs]);

  const remainingMs = Math.max(0, TARGET_TIMESTAMP_MS - nowMs);
  const countdown = getCountdownParts(remainingMs);
  const isUnlocked = isDevPreview || countdown.isComplete;

  return {
    nowMs,
    remainingMs,
    countdown,
    isUnlocked,
    isDevPreview,
    syncStatus,
  };
}
