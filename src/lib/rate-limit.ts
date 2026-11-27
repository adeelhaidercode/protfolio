/**
 * Minimal in-memory sliding-window rate limiter.
 * Good enough for a portfolio contact form. On serverless platforms each instance keeps
 * its own memory, so for stricter limits swap this for Upstash Redis (@upstash/ratelimit).
 */
type Bucket = number[];

const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit = 5, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const hits = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (hits.length >= limit) {
    buckets.set(key, hits);
    const retryAfter = Math.ceil((windowMs - (now - hits[0])) / 1000);
    return { ok: false as const, retryAfter };
  }
  hits.push(now);
  buckets.set(key, hits);

  // Opportunistic cleanup so the map doesn't grow forever.
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) {
      if (v.every((t) => now - t >= windowMs)) buckets.delete(k);
    }
  }
  return { ok: true as const, remaining: limit - hits.length };
}
