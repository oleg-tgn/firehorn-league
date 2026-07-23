"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { connectDB } from "@/lib/mongoose";
import { AdminUserModel } from "@/models/AdminUser";
import { createSession, deleteSession } from "@/lib/session";
import { loginSchema, type LoginFormValues } from "./schema";
import type { LoginSubmitResult } from "./login-form";

const GENERIC_ERROR = "Invalid email or password.";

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
    await connectDB();

    const admin = await AdminUserModel.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return { ok: false, error: GENERIC_ERROR };
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      return { ok: false, error: GENERIC_ERROR };
    }

    await createSession({ adminId: admin._id.toString(), email: admin.email });

    return { ok: true };
  } catch (err: unknown) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect("/admin/login");
}
