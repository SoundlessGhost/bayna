type Entry = { count: number; resetAt: number };

const store = new Map<string, Entry>();

/**
 * Simple in-memory fixed-window rate limiter.
 *
 * NOTE: per-instance only — counters reset on redeploy and are not shared
 * across serverless instances. Fine for low-volume COD. Swap for a shared
 * store (e.g. Upstash Redis) if traffic grows. (Revisit Phase 5.)
 */
export function rateLimit(
  key: string,
  { max = 5, windowMs = 60_000 }: { max?: number; windowMs?: number } = {},
): { ok: boolean; remaining: number; retryAfter: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: max - 1, retryAfter: 0 };
  }

  if (entry.count >= max) {
    return {
      ok: false,
      remaining: 0,
      retryAfter: Math.ceil((entry.resetAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { ok: true, remaining: max - entry.count, retryAfter: 0 };
}
