// Dates are plain "YYYY-MM-DD" strings and times plain "HH:mm" strings in the tour's
// local time (Barcelona). Nothing is converted between time zones.

export function isValidDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number) as [number, number, number];
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

export function isValidTime(value: unknown): value is string {
  return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function isPermittedTourStartTime(value: unknown): value is string {
  if (!isValidTime(value)) return false;
  const minutes = toMinutes(value);
  return minutes >= 10 * 60 && minutes <= 18 * 60;
}

/**
 * Checks the selected Barcelona-local start against the server's current instant.
 * Tour start times are between 10:00 and 18:00, outside Barcelona's DST transition
 * hour, so the local time can be converted to one unambiguous instant.
 */
export function isSameDayBookingWithinFourHours(
  date: string,
  time: string,
  now: Date = new Date(),
): boolean {
  if (!isValidDate(date) || !isPermittedTourStartTime(time)) return false;
  if (date !== todayInBarcelona(now)) return false;

  const selectedInstant = barcelonaLocalDateTimeToInstant(date, time);
  if (selectedInstant === null) return false;
  return selectedInstant - now.getTime() < 4 * 60 * 60 * 1000;
}

function barcelonaLocalDateTimeToInstant(date: string, time: string): number | null {
  const [year, month, day] = date.split("-").map(Number) as [number, number, number];
  const [hour, minute] = time.split(":").map(Number) as [number, number];
  const wantedAsUtc = Date.UTC(year, month - 1, day, hour, minute);
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  let instant = wantedAsUtc;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const parts = Object.fromEntries(
      formatter.formatToParts(new Date(instant)).map(({ type, value }) => [type, value]),
    );
    const displayedAsUtc = Date.UTC(
      Number(parts.year),
      Number(parts.month) - 1,
      Number(parts.day),
      Number(parts.hour),
      Number(parts.minute),
    );
    instant += wantedAsUtc - displayedAsUtc;
  }

  const final = Object.fromEntries(
    formatter.formatToParts(new Date(instant)).map(({ type, value }) => [type, value]),
  );
  return Number(final.year) === year && Number(final.month) === month &&
    Number(final.day) === day && Number(final.hour) === hour && Number(final.minute) === minute
    ? instant
    : null;
}

export function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number) as [number, number];
  return h * 60 + m;
}

export function fromMinutes(total: number): string {
  const clamped = Math.max(0, Math.min(total, 23 * 60 + 59));
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function addMinutes(time: string, minutes: number): string {
  return fromMinutes(toMinutes(time) + minutes);
}

/** Today's date in Barcelona, the place the tours run. */
export function todayInBarcelona(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}
