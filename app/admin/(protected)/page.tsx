import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getAllTournaments } from "@/features/tournaments/queries";
import { TournamentsTable } from "@/features/tournaments/tournaments-table";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const tournaments = await getAllTournaments();

  return (
    <div className="container max-w-2xl mx-auto py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Tournaments</h1>
        <Button asChild>
          <Link href="/admin/create">Add Tournament</Link>
        </Button>
      </div>

      <TournamentsTable data={tournaments} />
    </div>
  );
}
