import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from "@/components/data-table";
import { getAllTournaments } from "@/features/tournaments/queries";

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

      <DataTable>
        <DataTableHeader>
          <DataTableRow>
            <DataTableHead>#</DataTableHead>
            <DataTableHead>Title</DataTableHead>
            <DataTableHead>Date</DataTableHead>
            <DataTableHead />
          </DataTableRow>
        </DataTableHeader>
        <DataTableBody>
          {tournaments.length === 0 ? (
            <DataTableRow>
              <DataTableCell
                colSpan={4}
                className="py-6 text-center text-muted-foreground"
              >
                No tournaments yet.
              </DataTableCell>
            </DataTableRow>
          ) : (
            tournaments.map((t) => (
              <DataTableRow key={t._id}>
                <DataTableCell>{t.number}</DataTableCell>
                <DataTableCell>{t.title?.ru || t.title?.en}</DataTableCell>
                <DataTableCell>
                  {t.date ? new Date(t.date).toLocaleDateString() : "—"}
                </DataTableCell>
                <DataTableCell className="text-right">
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/admin/edit/${t._id}`}>Edit</Link>
                  </Button>
                </DataTableCell>
              </DataTableRow>
            ))
          )}
        </DataTableBody>
      </DataTable>
    </div>
  );
}
