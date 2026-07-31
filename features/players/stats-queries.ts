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
  wins: number;
};

// Counts, per linked Player, how many tournaments they appear in and how
// many they won. Only embedded roster/standing entries that have been
// manually linked to a Player (via the admin picker) are counted — anything
// still unlinked is silently excluded.
export async function getPlayerStats(): Promise<PlayerStatsRow[]> {
  await connectDB();
  const tournaments = await TournamentModel.find().lean();

  const played = new Map<string, number>();
  const wins = new Map<string, number>();

  for (const tournament of tournaments) {
    const seenInTournament = new Set<string>();

    function record(playerId: unknown, isWin: boolean) {
      if (!playerId) return;
      const id = String(playerId);
      if (!seenInTournament.has(id)) {
        seenInTournament.add(id);
        played.set(id, (played.get(id) ?? 0) + 1);
      }
      if (isWin) {
        wins.set(id, (wins.get(id) ?? 0) + 1);
      }
    }

    if (tournament.format === "team") {
      for (const team of tournament.teams ?? []) {
        const isWin = team.place === 1;
        for (const player of team.players ?? []) {
          record(player.player, isWin);
        }
      }
    } else {
      for (const standing of tournament.individualStandings ?? []) {
        record(standing.player, standing.place === 1);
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
        wins: wins.get(id) ?? 0,
      };
    })
    .sort((a, b) => b.wins - a.wins || b.played - a.played);
}
