import { getIronSession, type IronSession } from "iron-session";
import { cookies } from "next/headers";

const SESSION_SECRET = process.env.SESSION_SECRET;
if (!SESSION_SECRET) {
  throw new Error("Missing SESSION_SECRET in environment (.env.local)");
}

const COOKIE_NAME = "admin_session";
const SESSION_DURATION_S = 7 * 24 * 60 * 60;

export type SessionPayload = { adminId: string; email: string };

type IronSessionData = Partial<SessionPayload>;

async function session(): Promise<IronSession<IronSessionData>> {
  return getIronSession<IronSessionData>(await cookies(), {
    cookieName: COOKIE_NAME,
    password: SESSION_SECRET as string,
    ttl: SESSION_DURATION_S,
    cookieOptions: {
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
    },
  });
}

export async function createSession(payload: SessionPayload): Promise<void> {
  const s = await session();
  s.adminId = payload.adminId;
  s.email = payload.email;
  await s.save();
}

export async function deleteSession(): Promise<void> {
  const s = await session();
  s.destroy();
}

export async function getSession(): Promise<SessionPayload | null> {
  const s = await session();
  if (!s.adminId || !s.email) return null;
  return { adminId: s.adminId, email: s.email };
}

// Used inside Server Actions that must not rely solely on the layout gate.
export async function requireSession(): Promise<SessionPayload> {
  const s = await getSession();
  if (!s) throw new Error("Unauthorized");
  return s;
}
