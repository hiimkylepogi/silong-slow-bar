// Weekly hours from Google Maps (Tuesday closed). The shop's Facebook schedule for
// December 2026 keeps the same hours but also opens on Tuesdays.
export const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const OPEN = 8;
const TUESDAY = 2;

/** Shift to UTC+8 so the UTC getters read as Manila time (no daylight saving). */
export const toManila = (ms: number) => new Date(ms + 8 * 3600_000);

export const isDecemberSchedule = (d: Date) => d.getUTCFullYear() === 2026 && d.getUTCMonth() === 11;

/** Closing hour for a Manila date, or null when closed all day. */
export function closingHour(d: Date): number | null {
  const day = d.getUTCDay();
  if (day === TUESDAY && !isDecemberSchedule(d)) return null;
  return day === 0 || day === 6 ? 23 : 22;
}

const pm = (h: number) => `${h - 12} PM`;
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

export function getStatus(ms: number): { open: boolean; text: string } {
  const now = toManila(ms);
  const hour = now.getUTCHours();
  const close = closingHour(now);
  if (close !== null && hour >= OPEN && hour < close) return { open: true, text: `Open now until ${pm(close)}` };
  const prefix = close === null ? "Closed today" : "Closed now";
  if (close !== null && hour < OPEN) return { open: false, text: `${prefix}. Opens at 8 AM` };
  if (closingHour(addDays(now, 1)) !== null) return { open: false, text: `${prefix}. Opens tomorrow at 8 AM` };
  return { open: false, text: `${prefix}. Opens ${DAYS[addDays(now, 2).getUTCDay()]} at 8 AM` };
}

/** Monday-first rows. `ms` is null before the browser clock is known. */
export function weekRows(ms: number | null) {
  const now = ms === null ? null : toManila(ms);
  return [1, 2, 3, 4, 5, 6, 0].map((day) => {
    const weekend = day === 0 || day === 6;
    let time = weekend ? "8 AM – 11 PM" : "8 AM – 10 PM";
    if (day === TUESDAY) {
      if (!now) time = "Check Facebook";
      else if (!isDecemberSchedule(now)) time = "Closed";
    }
    return { day: DAYS[day], time, today: now?.getUTCDay() === day };
  });
}
