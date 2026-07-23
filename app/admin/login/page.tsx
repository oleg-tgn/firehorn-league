import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { LoginClient } from "./login-client";

export default async function AdminLoginPage() {
  const session = await getSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <LoginClient />
    </div>
  );
}
