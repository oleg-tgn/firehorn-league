import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { logout } from "@/features/auth/actions";
import { Button } from "@/components/ui/button";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div>
      <header className="border-b border-border">
        <div className="container max-w-4xl mx-auto flex items-center justify-between py-3">
          <span className="text-sm text-muted-foreground">{session.email}</span>
          <form action={logout}>
            <Button type="submit" variant="outline" size="sm">
              Log out
            </Button>
          </form>
        </div>
      </header>
      {children}
    </div>
  );
}
