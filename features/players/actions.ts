"use server";

import { connectDB } from "@/lib/mongoose";
import { requireSession } from "@/lib/session";
import { PlayerModel } from "@/models/Player";
import { searchPlayers, type PlayerDTO } from "./queries";
import { getPlayerHistory, type PlayerHistoryRow } from "./stats-queries";

const GENERIC_ERROR = "Something went wrong. Please try again.";

export async function getPlayerHistoryAction(
  playerId: string,
): Promise<PlayerHistoryRow[]> {
  return getPlayerHistory(playerId);
}

export async function searchPlayersAction(query: string): Promise<PlayerDTO[]> {
  try {
    await requireSession();
  } catch {
    return [];
  }
  return searchPlayers(query);
}

export async function createPlayerAction(input: {
  firstName: string;
  nick: string;
  lastName: string;
}): Promise<{ ok: true; player: PlayerDTO } | { ok: false; error: string }> {
  try {
    await requireSession();
  } catch {
    return { ok: false, error: "Unauthorized" };
  }

  const firstName = input.firstName.trim();
  if (!firstName) {
    return { ok: false, error: "First name is required." };
  }

  try {
    await connectDB();
    const doc = await PlayerModel.create({
      firstName,
      nick: input.nick.trim(),
      lastName: input.lastName.trim(),
    });
    return {
      ok: true,
      player: JSON.parse(JSON.stringify(doc)) as PlayerDTO,
    };
  } catch (err: unknown) {
    console.error("createPlayerAction failed", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}
