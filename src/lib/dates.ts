// Dates are stored as "YYYY-MM-DD" strings in the user's local time zone.
// Strings compare correctly with < and >, and they survive JSON with no surprises.

export function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  // Noon avoids daylight saving edge cases where midnight shifts a day
  const date = new Date(y, m - 1, d, 12);
  date.setDate(date.getDate() + days);
  return toDateKey(date);
}
