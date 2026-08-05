"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from "@/components/data-table";
import { formatTournamentDate } from "@/lib/utils";
import type { AppLocale } from "@/data/types";
import { getPlayerHistoryAction } from "./actions";
import type { PlayerHistoryRow } from "./stats-queries";

export function PlayerHistoryModal({
  playerId,
  displayName,
  onClose,
}: {
  playerId: string | null;
  displayName: string;
  onClose: () => void;
}) {
  const t = useTranslations("players");
  const locale = useLocale() as AppLocale;
  // Keyed by playerId so a still-loading fetch for a previous selection
  // can't flash its rows in under the newly-selected player.
  const [history, setHistory] = useState<{
    playerId: string;
    rows: PlayerHistoryRow[];
  } | null>(null);

  useEffect(() => {
    if (!playerId) return;
    getPlayerHistoryAction(playerId).then((rows) =>
      setHistory({ playerId, rows }),
    );
  }, [playerId]);

  const rows = history?.playerId === playerId ? history.rows : null;
  // Data loads before the dialog opens, so no half-rendered modal ever shows.
  const loading = playerId !== null && rows === null;

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 supports-backdrop-filter:backdrop-blur-xs">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      )}

      <Dialog open={rows !== null} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="flex max-h-[85vh] flex-col sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>{displayName}</DialogTitle>
          </DialogHeader>

          <div className="overflow-y-auto">
            <DataTable>
              <DataTableHeader>
                <DataTableRow>
                  <DataTableHead>{t("historyTournament")}</DataTableHead>
                  <DataTableHead>{t("historyDate")}</DataTableHead>
                  <DataTableHead>{t("historyTeam")}</DataTableHead>
                  <DataTableHead className="w-16">
                    {t("historyPlace")}
                  </DataTableHead>
                </DataTableRow>
              </DataTableHeader>
              <DataTableBody>
                {rows?.map((row) => (
                  <DataTableRow key={row.tournamentSlug}>
                    <DataTableCell className="whitespace-normal">
                      <Link
                        href={`/tournaments/${row.tournamentSlug}`}
                        className="text-foreground underline-offset-4 hover:underline"
                      >
                        #{row.tournamentNumber} {row.title[locale]}
                      </Link>
                    </DataTableCell>
                    <DataTableCell>
                      {formatTournamentDate(row.date, locale)}
                    </DataTableCell>
                    <DataTableCell>
                      {row.teamName ?? t("historyIndividual")}
                    </DataTableCell>
                    <DataTableCell>{row.place ?? "—"}</DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTable>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
