import { connectDB } from "@/lib/mongoose";
import { LoginAttemptModel } from "@/models/LoginAttempt";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 8;

export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

function isDuplicateKeyError(err: unknown): boolean {
  return typeof err === "object" && err !== null && (err as { code?: number }).code === 11000;
}

// Fixed-window counter stored in Mongo (not memory) so it works across
// serverless invocations, which don't share process memory. Deployment
// caches the connection per-instance (see lib/mongoose.ts), but every
// instance ends up reading/writing the same collection.
export async function checkLoginRateLimit(key: string): Promise<RateLimitResult> {
  await connectDB();
  const now = new Date();

  let doc;
  try {
    doc = await LoginAttemptModel.findOneAndUpdate(
      { key },
      {
        $inc: { count: 1 },
        $setOnInsert: { expiresAt: new Date(now.getTime() + WINDOW_MS) },
      },
      { upsert: true, new: true },
    );
  } catch (err) {
    // Two concurrent first-time requests can race on the unique index; the
    // loser just increments the doc the winner created instead of failing.
    if (!isDuplicateKeyError(err)) throw err;
    doc = await LoginAttemptModel.findOneAndUpdate(
      { key },
      { $inc: { count: 1 } },
      { new: true },
    );
  }

  if (!doc) return { allowed: true };

  if (doc.expiresAt <= now) {
    await LoginAttemptModel.updateOne(
      { key },
      { count: 1, expiresAt: new Date(now.getTime() + WINDOW_MS) },
    );
    return { allowed: true };
  }

  if (doc.count > MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((doc.expiresAt.getTime() - now.getTime()) / 1000),
    };
  }

  return { allowed: true };
}

export async function resetLoginRateLimit(key: string): Promise<void> {
  await connectDB();
  await LoginAttemptModel.deleteOne({ key });
}
