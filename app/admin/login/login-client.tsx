"use client";

import { useRouter } from "next/navigation";

import { login } from "@/features/auth/actions";
import { LoginForm, type LoginSubmitResult } from "@/features/auth/login-form";
import type { LoginFormValues } from "@/features/auth/schema";

export function LoginClient() {
  const router = useRouter();

  async function onSubmit(data: LoginFormValues): Promise<LoginSubmitResult> {
    const result = await login(data);
    if (result.ok) {
      router.push("/admin");
      router.refresh();
    }
    return result;
  }

  return <LoginForm onSubmit={onSubmit} />;
}
