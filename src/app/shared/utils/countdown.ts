export const COUNTDOWN_UNITS = ['days', 'hours', 'minutes', 'seconds'] as const;

export type CountdownUnit = (typeof COUNTDOWN_UNITS)[number];

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

export function countdownParts(targetIso: string, now = Date.now()): CountdownParts {
  const remaining = Math.max(0, new Date(targetIso).getTime() - now);
  return {
    days: String(Math.floor(remaining / DAY)),
    hours: pad(Math.floor((remaining % DAY) / HOUR)),
    minutes: pad(Math.floor((remaining % HOUR) / MINUTE)),
    seconds: pad(Math.floor((remaining % MINUTE) / SECOND)),
  };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}
