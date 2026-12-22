const windowMs = 10 * 60 * 1000;
const limit = 5;
const maxVisitors = 10_000;
const visits = new Map<string, number[]>();

/**
 * True when this visitor has already sent five enquiries in ten minutes.
 * Counted in this server's memory: with several servers, use a shared store. See plan.md.
 */
export function isLimited(visitor: string, now = Date.now()) {
  const recent = (visits.get(visitor) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= limit) return true;
  visits.delete(visitor);
  visits.set(visitor, [...recent, now]);
  const oldest = visits.keys().next().value;
  if (visits.size > maxVisitors && oldest) visits.delete(oldest);
  return false;
}
