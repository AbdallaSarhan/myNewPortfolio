/** Month helpers for the work timeline. Dates are "YYYY-MM"; no end date means "present". */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Span = { start: string; end?: string };

/** Months since year 0, so two dates can be subtracted. */
export function monthIndex(ym: string): number {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
}

/** The current month. Computed at build time, so redeploying refreshes "present" durations. */
export function nowIndex(): number {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
}

export function endIndex(span: Span): number {
  return span.end ? monthIndex(span.end) : nowIndex();
}

/** Inclusive month count: May–Aug = 4 months. */
export function monthCount(span: Span): number {
  return endIndex(span) - monthIndex(span.start) + 1;
}

export function formatMonth(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

export function formatRange(span: Span): string {
  return `${formatMonth(span.start)} – ${span.end ? formatMonth(span.end) : "present"}`;
}

export function formatDuration(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (rest) parts.push(`${rest} mo${rest > 1 ? "s" : ""}`);
  return parts.join(" ");
}
