import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getAllTournaments } from "@/features/tournaments/queries";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const tournaments = await getAllTournaments();

  return (
    <div className="container max-w-4xl mx-auto py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Tournaments</h1>
        <Button asChild>
          <Link href="/admin/create">Add Tournament</Link>
        </Button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-left">
              <th className="px-4 py-2 font-medium">#</th>
              <th className="px-4 py-2 font-medium">Title</th>
              <th className="px-4 py-2 font-medium">Date</th>
              <th className="px-4 py-2 font-medium" />
            </tr>
          </thead>
          <tbody>
            {tournaments.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-6 text-center text-muted-foreground"
                >
                  No tournaments yet.
                </td>
              </tr>
            ) : (
              tournaments.map((t) => (
                <tr
                  key={t._id}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-4 py-2">{t.number}</td>
                  <td className="px-4 py-2">{t.title?.ru || t.title?.en}</td>
                  <td className="px-4 py-2">
                    {t.date ? new Date(t.date).toLocaleDateString() : "—"}
                  </td>
                  <td className="px-4 py-2 text-right">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/admin/edit/${t._id}`}>Edit</Link>
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
