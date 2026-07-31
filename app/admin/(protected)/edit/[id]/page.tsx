import { notFound } from "next/navigation";

import { AdminBreadcrumb } from "../../_components/admin-breadcrumb";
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
    format: tournament.format === "individual" ? "individual" : "team",
    banner: {
      desktop: tournament.banner?.desktop ?? "",
      mobile: tournament.banner?.mobile ?? "",
    },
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
    teams: (tournament.teams ?? []).map((team) => ({
      name: team.name ?? "",
      place: team.place ?? undefined,
      players: (team.players ?? []).map((player) => ({
        firstName: player.firstName ?? "",
        nick: player.nick ?? "",
        lastName: player.lastName ?? "",
        player: player.player ? String(player.player) : undefined,
      })),
    })),
    individualStandings: (tournament.individualStandings ?? []).map(
      (entry) => ({
        place: entry.place,
        firstName: entry.firstName ?? "",
        nick: entry.nick ?? "",
        lastName: entry.lastName ?? "",
        player: entry.player ? String(entry.player) : undefined,
      }),
    ),
    videos: (tournament.videos ?? []).map((video) => ({
      title: video.title ?? "",
      youtubeUrl: video.youtubeUrl ?? "",
    })),
    photos: (tournament.photos ?? []).map((photo) => ({
      url: photo.url ?? "",
      caption: photo.caption ?? "",
    })),
    sponsors: (tournament.sponsors ?? []).map((sponsor) => ({
      name: sponsor.name ?? "",
      logo: sponsor.logo ?? "",
      url: sponsor.url ?? "",
    })),
    vkPhotoUrl: tournament.vkPhotoUrl ?? "",
    googlePhotoUrl: tournament.googlePhotoUrl ?? "",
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

  const tournamentTitle =
    tournament.title?.ru || tournament.title?.en || `#${tournament.number}`;

  return (
    <div className="container max-w-2xl mx-auto py-10">
      <AdminBreadcrumb current={tournamentTitle} />
      <EditTournamentForm id={id} defaultValues={toFormValues(tournament)} />
    </div>
  );
}
