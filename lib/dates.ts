/** "2026-09" becomes "Sep 2026". A plain year stays as it is. The space never breaks across lines. */
export function showDate(value: string) {
  if (value.length === 4) return value;
  return new Date(`${value}-01T00:00:00Z`).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).replace(" ", "\u00a0");
}
