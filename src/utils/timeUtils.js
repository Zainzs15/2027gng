export const TARGET_ISO = '2027-01-01T00:00:00+05:00';
export const TARGET_TIMESTAMP_MS = Date.parse(TARGET_ISO);
export const PAKISTAN_TIMEZONE = 'Asia/Karachi';

/**
 * Fetches authoritative current UTC timestamp in milliseconds from public time APIs.
 * Tries worldtimeapi.org first, then timeapi.io as a secondary fallback.
 * Returns null if all network requests fail or time out.
 */
export async function fetchNetworkTimestampMs(timeoutMs = 4000) {
  const endpoints = [
    {
      url: 'https://api.aladhan.com/v1/currentTimestamp?zone=Asia/Karachi',
      parse: (data) => {
        const raw = data?.data;
        const sec = typeof raw === 'string' || typeof raw === 'number' ? Number(raw) : NaN;
        return Number.isFinite(sec) && sec > 0 ? sec * 1000 : null;
      },
    },
    {
      url: 'https://timeapi.io/api/time/current/zone?timeZone=Asia/Karachi',
      parse: (data) => {
        if (typeof data?.dateTime === 'string') {
          // timeapi.io returns local Asia/Karachi dateTime without offset
          const parsed = Date.parse(`${data.dateTime}+05:00`);
          return Number.isFinite(parsed) ? parsed : null;
        }
        return null;
      },
    },
  ];

  for (const endpoint of endpoints) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(endpoint.url, {
        signal: controller.signal,
        cache: 'no-store',
      });
      if (!response.ok) continue;
      const data = await response.json();
      const ts = endpoint.parse(data);
      if (typeof ts === 'number' && Number.isFinite(ts) && ts > 0) {
        return ts;
      }
    } catch {
      // Ignore CORS, abort, or network errors and try next source
    } finally {
      clearTimeout(timer);
    }
  }

  return null;
}

/**
 * Breaks remaining milliseconds into days, hours, minutes, seconds.
 */
export function getCountdownParts(remainingMs) {
  const clamped = Math.max(0, remainingMs);
  const totalSeconds = Math.floor(clamped / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalSeconds,
    isComplete: clamped <= 0,
  };
}

export function padTwo(num) {
  return String(num).padStart(2, '0');
}

/**
 * Formats a timestamp in Asia/Karachi for display / accessibility.
 */
export function formatPakistanClock(timestampMs) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: PAKISTAN_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date(timestampMs));
  } catch {
    return '';
  }
}
