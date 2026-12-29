import { useState, useEffect, useCallback, useRef } from 'react';

const ADMIN_SESSION_KEY = 'the-gang-2027-admin-session';
const ADMIN_PASSCODE = '090078601';
export const ADMIN_ACCESS_DURATION_MS = 15 * 60 * 1000; // 15 minutes

function readValidSession() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed?.expiresAt === 'number' &&
      Number.isFinite(parsed.expiresAt) &&
      Date.now() < parsed.expiresAt
    ) {
      return parsed;
    }
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
    return null;
  } catch {
    return null;
  }
}

function clearSession() {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Manages device-only, session-scoped temporary admin access.
 * - Stored strictly in sessionStorage (no localStorage or cookies).
 * - Preserved across normal page refreshes while the session is active.
 * - Revoked when leaving the page/tab or when the configured duration expires.
 */
export function useAdminAccess() {
  const isUnloadingRef = useRef(false);

  const [session, setSession] = useState(() => {
    if (typeof window === 'undefined') return null;
    // If the user navigated back via browser history after leaving, revoke
    const navEntry = window.performance?.getEntriesByType?.('navigation')?.[0];
    if (navEntry && navEntry.type === 'back_forward') {
      clearSession();
      return null;
    }
    return readValidSession();
  });

  const [justGranted, setJustGranted] = useState(false);

  const revokeAccess = useCallback(() => {
    clearSession();
    setSession(null);
    setJustGranted(false);
  }, []);

  const attemptUnlock = useCallback((passwordInput) => {
    if (passwordInput !== ADMIN_PASSCODE) {
      return false;
    }

    const now = Date.now();
    const nextSession = {
      grantedAt: now,
      expiresAt: now + ADMIN_ACCESS_DURATION_MS,
    };

    try {
      window.sessionStorage.setItem(
        ADMIN_SESSION_KEY,
        JSON.stringify(nextSession)
      );
    } catch {
      // Even if sessionStorage is restricted, keep in-memory for this view
    }

    setSession(nextSession);
    setJustGranted(true);
    return true;
  }, []);

  // Auto-hide the "Temporary Access Granted" toast after 4.5s
  useEffect(() => {
    if (!justGranted) return undefined;
    const timer = setTimeout(() => setJustGranted(false), 4500);
    return () => clearTimeout(timer);
  }, [justGranted]);

  // Schedule automatic lock when temporary access duration expires
  useEffect(() => {
    if (!session?.expiresAt) return undefined;

    const remaining = session.expiresAt - Date.now();
    if (remaining <= 0) {
      revokeAccess();
      return undefined;
    }

    const expireTimer = setTimeout(() => {
      revokeAccess();
    }, remaining);

    return () => clearTimeout(expireTimer);
  }, [session, revokeAccess]);

  // Revoke when leaving the website / switching away, while preserving normal page refreshes
  useEffect(() => {
    if (!session) return undefined;

    const handleBeforeUnload = () => {
      isUnloadingRef.current = true;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && !isUnloadingRef.current) {
        revokeAccess();
      }
    };

    const handlePageHide = (event) => {
      // If cached in bfcache (navigating away to another site), revoke
      if (event.persisted) {
        revokeAccess();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
    };
  }, [session, revokeAccess]);

  const isAdminUnlocked = Boolean(session && Date.now() < session.expiresAt);

  return {
    isAdminUnlocked,
    justGranted,
    attemptUnlock,
    revokeAccess,
  };
}
