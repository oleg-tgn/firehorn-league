import { notFound } from "next/navigation";

import {
  getTournamentById,
  type TournamentDTO,
} from "@/features/tournaments/queries";
import type { TournamentFormValues } from "@/features/tournaments/schema";
import { EditTournamentForm } from "./edit-tournament-form";

function toFormValues(tournament: TournamentDTO): TournamentFormValues {
  return {
    number: tournament.number,
    title: {
      ru: tournament.title?.ru ?? "",
      en: tournament.title?.en ?? "",
    },
    date: tournament.date ? tournament.date.slice(0, 10) : "",
    venue: {
      name: {
        ru: tournament.venue?.name?.ru ?? "",
        en: tournament.venue?.name?.en ?? "",
      },
      address: {
        ru: tournament.venue?.address?.ru ?? "",
        en: tournament.venue?.address?.en ?? "",
      },
      mapsUrl: tournament.venue?.mapsUrl ?? "",
    },
    bracket: {
      format: tournament.bracket?.format ?? "",
      finalScore: tournament.bracket?.finalScore ?? "",
      notes: tournament.bracket?.notes ?? "",
      challongeId: tournament.bracket?.challongeId ?? "",
    },
    individualStandings: (tournament.individualStandings ?? [])
      .map((entry) =>
        typeof entry === "string" ? entry : (entry.name ?? entry.nick ?? ""),
      )
      .join("\n"),
  };
}

export default async function EditTournamentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tournament = await getTournamentById(id);

  if (!tournament) notFound();

  return (
    <div className="container max-w-xl mx-auto py-10">
      <EditTournamentForm id={id} defaultValues={toFormValues(tournament)} />
    </div>
  );
}
