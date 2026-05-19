/* ═══════════════════════════════════════════════════════
   IST Date Utilities — Single source of truth for
   Indian Standard Time date calculations.
   
   IST = UTC + 5:30
   All daily resets happen at 12:00 AM IST.
   ═══════════════════════════════════════════════════════ */

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000; // +5:30 in milliseconds

/**
 * Returns the current IST date key as "YYYY-MM-DD".
 * This is used for daily usage counting and reset logic.
 */
export function getISTDateKey(date?: Date): string {
  const now = date || new Date();
  const istTime = new Date(now.getTime() + IST_OFFSET_MS);
  return istTime.toISOString().split('T')[0];
}

/**
 * Returns IST midnight as a UTC Date object.
 * Useful for storing in the database as the reset timestamp.
 * 
 * Example: If today is May 19 IST, returns May 19 00:00 IST = May 18 18:30 UTC
 */
export function getISTMidnight(): Date {
  const now = new Date();
  const istTime = new Date(now.getTime() + IST_OFFSET_MS);
  const istDateStr = istTime.toISOString().split('T')[0]; // "2026-05-19"
  // IST midnight in UTC = date 00:00 IST - 5:30 = previous day 18:30 UTC
  return new Date(`${istDateStr}T00:00:00+05:30`);
}

/**
 * Check if the saved reset timestamp is from before today (in IST).
 * Returns true if it's a new day and the counter should be reset.
 */
export function isNewDayIST(savedResetAt: Date): boolean {
  const savedDateKey = getISTDateKey(savedResetAt);
  const todayDateKey = getISTDateKey();
  return savedDateKey !== todayDateKey;
}
