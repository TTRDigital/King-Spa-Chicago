/**
 * A visiting date as guests write it in the US, month first (12/31/2026, 1/5/27), as year-month-day (2026-12-31), which
 * GoHighLevel's date fields take and nobody can read as another day. Empty for anything else, such as 31/12/2026.
 */
export function isoDate(text: string): string {
  const [, month, day, year] = text.trim().match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})$/) ?? [];
  if (!month) return "";
  const iso = `${year.padStart(4, "20")}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  // A day that isn't in the calendar (02/30/2027) becomes another day here, or none.
  const date = new Date(`${iso}T00:00Z`);
  return !isNaN(+date) && date.toISOString().startsWith(iso) ? iso : "";
}
