import { connectDB } from "@/lib/mongoose";
import { formatPlayerName } from "@/features/tournaments/format-player-name";
import { PlayerModel } from "@/models/Player";
import { TournamentModel } from "@/models/Tournament";

export type PlayerStatsRow = {
  playerId: string;
  displayName: string;
  firstName: string;
  nick: string;
  lastName: string;
  played: number;
  gold: number;
  silver: number;
  bronze: number;
};

// Counts, per linked Player, how many tournaments they appear in and how
// many gold (1st), silver (2nd), and bronze (3rd) places they took. Only
// embedded roster/standing entries that have been manually linked to a
// Player (via the admin picker) are counted — anything still unlinked is
// silently excluded.
export async function getPlayerStats(): Promise<PlayerStatsRow[]> {
  await connectDB();
  const tournaments = await TournamentModel.find().lean();

  const played = new Map<string, number>();
  const gold = new Map<string, number>();
  const silver = new Map<string, number>();
  const bronze = new Map<string, number>();

  for (const tournament of tournaments) {
    const seenInTournament = new Set<string>();

    function record(playerId: unknown, place: number | null | undefined) {
      if (!playerId) return;
      const id = String(playerId);
      if (!seenInTournament.has(id)) {
        seenInTournament.add(id);
        played.set(id, (played.get(id) ?? 0) + 1);
      }
      if (place === 1) gold.set(id, (gold.get(id) ?? 0) + 1);
      else if (place === 2) silver.set(id, (silver.get(id) ?? 0) + 1);
      else if (place === 3) bronze.set(id, (bronze.get(id) ?? 0) + 1);
    }

    if (tournament.format === "team") {
      for (const team of tournament.teams ?? []) {
        for (const player of team.players ?? []) {
          record(player.player, team.place);
        }
      }
    } else {
      for (const standing of tournament.individualStandings ?? []) {
        record(standing.player, standing.place);
      }
    }
  }

  const playerIds = Array.from(played.keys());
  const players = await PlayerModel.find({ _id: { $in: playerIds } }).lean();
  const playerById = new Map(players.map((p) => [String(p._id), p]));

  return playerIds
    .map((id) => {
      const player = playerById.get(id);
      return {
        playerId: id,
        displayName: player ? formatPlayerName(player) : "Unknown player",
        firstName: player?.firstName ?? "",
        nick: player?.nick ?? "",
        lastName: player?.lastName ?? "",
        played: played.get(id) ?? 0,
        gold: gold.get(id) ?? 0,
        silver: silver.get(id) ?? 0,
        bronze: bronze.get(id) ?? 0,
      };
    })
    .sort(
      (a, b) =>
        b.gold - a.gold ||
        b.silver - a.silver ||
        b.bronze - a.bronze ||
        b.played - a.played,
    );
}
