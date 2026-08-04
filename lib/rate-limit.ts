import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const REDIS_URL = process.env.REDIS_KV_REST_API_URL;
const REDIS_TOKEN = process.env.REDIS_KV_REST_API_TOKEN;
if (!REDIS_URL || !REDIS_TOKEN) {
  throw new Error(
    "Missing REDIS_KV_REST_API_URL / REDIS_KV_REST_API_TOKEN in environment (.env.local)",
  );
}

const ratelimit = new Ratelimit({
  redis: new Redis({ url: REDIS_URL, token: REDIS_TOKEN }),
  limiter: Ratelimit.slidingWindow(8, "10 m"),
  prefix: "login",
});

export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

export async function checkLoginRateLimit(key: string): Promise<RateLimitResult> {
  const { success, reset } = await ratelimit.limit(key);
  if (success) return { allowed: true };
  return {
    allowed: false,
    retryAfterSeconds: Math.max(1, Math.ceil((reset - Date.now()) / 1000)),
  };
}

export async function resetLoginRateLimit(key: string): Promise<void> {
  await ratelimit.resetUsedTokens(key);
}
