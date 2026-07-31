"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  SortableDataTable,
  SortableHeader,
} from "@/components/sortable-data-table";
import type { TournamentDTO } from "@/features/tournaments/queries";
import { formatTournamentDate } from "@/lib/utils";

function tournamentTitle(tournament: TournamentDTO): string {
  return tournament.title?.ru || tournament.title?.en || "";
}

function matchesQuery(tournament: TournamentDTO, query: string): boolean {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const fields = [
    tournamentTitle(tournament).toLowerCase(),
    formatTournamentDate(tournament.date, "ru").toLowerCase(),
    String(tournament.number ?? ""),
  ];
  return words.every((word) => fields.some((field) => field.includes(word)));
}

export function TournamentsTable({ data }: { data: TournamentDTO[] }) {
  const columns = useMemo<ColumnDef<TournamentDTO>[]>(
    () => [
      {
        accessorKey: "number",
        header: ({ column }) => <SortableHeader label="#" column={column} />,
        meta: { headerClassName: "w-16" },
      },
      {
        id: "title",
        accessorFn: (row) => tournamentTitle(row),
        header: ({ column }) => (
          <SortableHeader label="Title" column={column} />
        ),
      },
      {
        id: "date",
        // Sort chronologically; render as a localized date string.
        accessorFn: (row) => (row.date ? new Date(row.date).getTime() : 0),
        header: ({ column }) => <SortableHeader label="Date" column={column} />,
        cell: ({ row }) =>
          row.original.date
            ? formatTournamentDate(row.original.date, "ru")
            : "—",
      },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        enableGlobalFilter: false,
        cell: ({ row }) => (
          <Button asChild variant="outline" size="sm">
            <Link href={`/admin/edit/${row.original._id}`}>Edit</Link>
          </Button>
        ),
        meta: { cellClassName: "text-right" },
      },
    ],
    [],
  );

  return (
    <SortableDataTable
      columns={columns}
      data={data}
      initialSorting={[{ id: "number", desc: true }]}
      globalFilterFn={(row, _columnId, filterValue) =>
        matchesQuery(row.original, String(filterValue))
      }
      searchPlaceholder="Search tournaments…"
      emptyMessage="No tournaments yet."
      noResultsMessage="No tournaments found."
      pageSize={Math.max(data.length, 1)}
    />
  );
}
