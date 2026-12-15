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

// Whole days from `from` to `to` (negative if `to` is earlier).
// Date.UTC has no daylight saving, so every day is exactly 24 hours long here.
export function daysBetween(from: string, to: string): number {
  const utc = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((utc(to) - utc(from)) / 86_400_000);
}

// "Dec 14" style label for a date key, in the user's own locale
export function formatDay(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, m - 1, d, 12).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export function greeting(hour: number): string {
  if (hour < 5) return "Up late";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
