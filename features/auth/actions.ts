"use server";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/mongoose";
import { checkLoginRateLimit, resetLoginRateLimit } from "@/lib/rate-limit";
import { AdminUserModel } from "@/models/AdminUser";
import { createSession, deleteSession } from "@/lib/session";
import { loginSchema, type LoginFormValues } from "./schema";
import type { LoginSubmitResult } from "./login-form";

const GENERIC_ERROR = "Invalid email or password.";

async function getClientIp(): Promise<string> {
  const h = await headers();
  const forwardedFor = h.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return h.get("x-real-ip") ?? "unknown";
}

export async function login(
  input: LoginFormValues,
): Promise<LoginSubmitResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { email, password } = parsed.data;

  try {
    const ip = await getClientIp();
    const rateLimitKey = `login:${ip}`;

    const rateLimit = await checkLoginRateLimit(rateLimitKey);
    if (!rateLimit.allowed) {
      const minutes = Math.ceil(rateLimit.retryAfterSeconds / 60);
      return {
        ok: false,
        error: `Too many login attempts. Try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`,
      };
    }

    await connectDB();

    const admin = await AdminUserModel.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return { ok: false, error: GENERIC_ERROR };
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      return { ok: false, error: GENERIC_ERROR };
    }

    await resetLoginRateLimit(rateLimitKey);
    await createSession({ adminId: admin._id.toString(), email: admin.email });

    return { ok: true };
  } catch (err: unknown) {
    console.error("login failed", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect("/admin/login");
}
