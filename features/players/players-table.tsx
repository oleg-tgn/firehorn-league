"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { useTranslations } from "next-intl";

import {
  SortableDataTable,
  SortableHeader,
} from "@/components/sortable-data-table";
import { PlayerHistoryModal } from "@/features/players/player-history-modal";
import type { PlayerStatsRow } from "@/features/players/stats-queries";

// Each whitespace-separated word must match somewhere (firstName, nick, or
// lastName), but different words can match different fields — so searching
// any single component (just the nick, just the last name, ...) works, as
// does a full "First Nick Last" query even though no single field holds it.
function matchesQuery(row: PlayerStatsRow, query: string): boolean {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const fields = [row.firstName, row.nick, row.lastName].map((field) =>
    field.toLowerCase(),
  );
  return words.every((word) => fields.some((field) => field.includes(word)));
}

export function PlayersTable({ data }: { data: PlayerStatsRow[] }) {
  const t = useTranslations("players");
  const [selected, setSelected] = useState<PlayerStatsRow | null>(null);

  const columns = useMemo<ColumnDef<PlayerStatsRow>[]>(
    () => [
      {
        id: "player",
        // A player with no last name sorts by first name instead, so
        // partial rosters don't all collapse to the front/back of the list.
        accessorFn: (row) => (row.lastName || row.firstName).toLowerCase(),
        sortingFn: (a, b) =>
          (a.getValue("player") as string).localeCompare(
            b.getValue("player") as string,
            "ru",
          ),
        header: ({ column }) => (
          <SortableHeader label={t("player")} column={column} />
        ),
        cell: ({ row }) => (
          <span title={row.original.displayName}>
            {row.original.displayName}
          </span>
        ),
        meta: {
          cellClassName: "max-w-xs truncate md:max-w-40",
        },
      },
      {
        accessorKey: "played",
        header: ({ column }) => (
          <SortableHeader label={t("played")} column={column} />
        ),
        meta: { headerClassName: "w-20 whitespace-normal" },
      },
      {
        accessorKey: "gold",
        header: ({ column }) => (
          <SortableHeader label={t("gold")} column={column} />
        ),
        meta: { headerClassName: "w-16 whitespace-normal" },
      },
      {
        accessorKey: "silver",
        header: ({ column }) => (
          <SortableHeader label={t("silver")} column={column} />
        ),
        meta: { headerClassName: "w-16 whitespace-normal" },
      },
      {
        accessorKey: "bronze",
        header: ({ column }) => (
          <SortableHeader label={t("bronze")} column={column} />
        ),
        meta: { headerClassName: "w-16 whitespace-normal" },
      },
    ],
    [t],
  );

  return (
    <>
      <SortableDataTable
        columns={columns}
        data={data}
        rowNumberLabel={t("rank")}
        // Ranked by medals/tournaments played until the user sorts a column
        // themselves — matches how standings are conventionally presented.
        initialSorting={[
          { id: "gold", desc: true },
          { id: "silver", desc: true },
          { id: "bronze", desc: true },
          { id: "played", desc: true },
        ]}
        globalFilterFn={(row, _columnId, filterValue) =>
          matchesQuery(row.original, String(filterValue))
        }
        searchPlaceholder={t("searchPlaceholder")}
        emptyMessage={t("empty")}
        noResultsMessage={t("noResults")}
        previousPageLabel={t("previousPage")}
        nextPageLabel={t("nextPage")}
        resetLabel={t("reset")}
        onRowClick={setSelected}
      />

      <PlayerHistoryModal
        playerId={selected?.playerId ?? null}
        displayName={selected?.displayName ?? ""}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
