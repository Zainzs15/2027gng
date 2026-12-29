export const TARGET_ISO = '2027-01-01T00:00:00+05:00';
export const TARGET_TIMESTAMP_MS = Date.parse(TARGET_ISO);
export const PAKISTAN_TIMEZONE = 'Asia/Karachi';

let pktFormatter = null;

function getPakistanFormatter() {
  if (!pktFormatter) {
    pktFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: PAKISTAN_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  }
  return pktFormatter;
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
 * Formats a timestamp dynamically in Pakistan Standard Time (Asia/Karachi).
 */
export function formatPakistanClock(timestampMs) {
  try {
    return getPakistanFormatter().format(new Date(timestampMs));
  } catch {
    return new Date(timestampMs).toLocaleTimeString('en-US', {
      timeZone: PAKISTAN_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  }
}
