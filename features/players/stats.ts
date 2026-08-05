// Pure data-processing for player stats/history — no DB access, so these are
// unit-testable with plain fixtures. IO (fetching from MongoDB) lives in
// stats-queries.ts and calls into these.

import { formatPlayerName } from "@/features/tournaments/format-player-name";
import type { LocalizedString } from "@/data/types";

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

export type PlayerHistoryRow = {
  tournamentSlug: string;
  tournamentNumber: number;
  title: LocalizedString;
  date?: string;
  format: "team" | "individual";
  teamName: string | null; // null when the tournament was individual-format
  place: number | null;
};

// Minimal shapes this module needs — decoupled from the Mongoose schema so
// tests can pass plain fixtures instead of real documents.
export type TournamentForStats = {
  format: "team" | "individual";
  teams?: readonly {
    place?: number | null;
    players?: readonly { player?: unknown }[];
  }[];
  individualStandings?: readonly {
    place?: number | null;
    player?: unknown;
  }[];
};

export type PlayerForStats = {
  _id: unknown;
  firstName: string;
  nick?: string;
  lastName?: string;
};

// Counts, per linked Player, how many tournaments they appear in and how
// many gold (1st), silver (2nd), and bronze (3rd) places they took. Only
// embedded roster/standing entries that have been manually linked to a
// Player (via the admin picker) are counted — anything still unlinked is
// silently excluded.
export function computePlayerStats(
  tournaments: readonly TournamentForStats[],
  players: readonly PlayerForStats[],
): PlayerStatsRow[] {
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

  const playerById = new Map(players.map((p) => [String(p._id), p]));

  return Array.from(played.keys())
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

export type TournamentForHistory = {
  slug: string;
  number: number;
  title: LocalizedString;
  date?: Date | null;
  format: "team" | "individual";
  teams?: readonly {
    name: string;
    place?: number | null;
    players?: readonly { player?: unknown }[];
  }[];
  individualStandings?: readonly {
    place?: number | null;
    player?: unknown;
  }[];
};

// One row per tournament a given (linked) player appears in, most recent
// first. Tournaments the player doesn't actually appear in are skipped here
// (not just relied on the DB query to pre-filter), so this stays correct
// even if the caller passes an unfiltered list.
export function computePlayerHistory(
  tournaments: readonly TournamentForHistory[],
  playerId: string,
): PlayerHistoryRow[] {
  const rows: PlayerHistoryRow[] = [];

  for (const tournament of tournaments) {
    let place: number | null = null;
    let teamName: string | null = null;
    let found = false;

    if (tournament.format === "team") {
      for (const team of tournament.teams ?? []) {
        if (team.players?.some((p) => String(p.player) === playerId)) {
          place = team.place ?? null;
          teamName = team.name;
          found = true;
          break;
        }
      }
    } else {
      const standing = (tournament.individualStandings ?? []).find(
        (s) => String(s.player) === playerId,
      );
      if (standing) {
        place = standing.place ?? null;
        found = true;
      }
    }

    if (!found) continue;

    rows.push({
      tournamentSlug: tournament.slug,
      tournamentNumber: tournament.number,
      title: tournament.title,
      date: tournament.date ? tournament.date.toISOString() : undefined,
      format: tournament.format,
      teamName,
      place,
    });
  }

  return rows.sort((a, b) => b.tournamentNumber - a.tournamentNumber);
}
