import { connectDB } from "@/lib/mongoose";
import { PlayerModel } from "@/models/Player";
import { TournamentModel } from "@/models/Tournament";
import { computePlayerHistory, computePlayerStats } from "./stats";
import type { PlayerHistoryRow, PlayerStatsRow } from "./stats";

export type { PlayerHistoryRow, PlayerStatsRow };

export async function getPlayerStats(): Promise<PlayerStatsRow[]> {
  await connectDB();
  const [tournaments, players] = await Promise.all([
    TournamentModel.find().lean(),
    PlayerModel.find().lean(),
  ]);

  return computePlayerStats(tournaments, players);
}

// One row per tournament a given (linked) player appears in, most recent
// first. Only reads the two tournaments arrays that can hold this player, so
// it stays cheap even though it re-scans each tournament's roster.
export async function getPlayerHistory(
  playerId: string,
): Promise<PlayerHistoryRow[]> {
  await connectDB();
  const tournaments = await TournamentModel.find({
    $or: [
      { "teams.players.player": playerId },
      { "individualStandings.player": playerId },
    ],
  }).lean();

  return computePlayerHistory(tournaments, playerId);
}
