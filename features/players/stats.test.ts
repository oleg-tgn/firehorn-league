import { describe, expect, it } from "vitest";
import {
  computePlayerHistory,
  computePlayerStats,
  type PlayerForStats,
  type TournamentForHistory,
  type TournamentForStats,
} from "./stats";

const player = (
  id: string,
  overrides: Partial<PlayerForStats> = {},
): PlayerForStats => ({
  _id: id,
  firstName: id,
  ...overrides,
});

describe("computePlayerStats", () => {
  it("counts every player on the winning team as played + gold", () => {
    const tournaments: TournamentForStats[] = [
      {
        format: "team",
        teams: [
          {
            place: 1,
            players: [{ player: "p1" }, { player: "p2" }],
          },
          {
            place: 2,
            players: [{ player: "p3" }],
          },
        ],
      },
    ];
    const players = [player("p1"), player("p2"), player("p3")];

    const result = computePlayerStats(tournaments, players);

    expect(result.find((r) => r.playerId === "p1")).toMatchObject({
      played: 1,
      gold: 1,
      silver: 0,
      bronze: 0,
    });
    expect(result.find((r) => r.playerId === "p2")).toMatchObject({
      played: 1,
      gold: 1,
    });
    expect(result.find((r) => r.playerId === "p3")).toMatchObject({
      played: 1,
      gold: 0,
      silver: 1,
    });
  });

  it("counts individual-format standings per player", () => {
    const tournaments: TournamentForStats[] = [
      {
        format: "individual",
        individualStandings: [
          { place: 1, player: "p1" },
          { place: 3, player: "p2" },
        ],
      },
    ];
    const players = [player("p1"), player("p2")];

    const result = computePlayerStats(tournaments, players);

    expect(result.find((r) => r.playerId === "p1")).toMatchObject({
      played: 1,
      gold: 1,
    });
    expect(result.find((r) => r.playerId === "p2")).toMatchObject({
      played: 1,
      bronze: 1,
    });
  });

  it("excludes roster entries that aren't linked to a Player", () => {
    const tournaments: TournamentForStats[] = [
      {
        format: "team",
        teams: [
          {
            place: 1,
            // "Noname" — recorded at the tournament but never linked via the
            // admin picker, so `player` is absent.
            players: [{}, { player: "p1" }],
          },
        ],
      },
    ];
    const players = [player("p1")];

    const result = computePlayerStats(tournaments, players);

    expect(result).toHaveLength(1);
    expect(result[0].playerId).toBe("p1");
  });

  it("sorts by gold, then silver, then bronze, then played", () => {
    const tournaments: TournamentForStats[] = [
      {
        format: "individual",
        individualStandings: [
          { place: 2, player: "p1" }, // more silvers, no golds
          { place: 1, player: "p2" }, // one gold
        ],
      },
      {
        format: "individual",
        individualStandings: [{ place: 2, player: "p1" }],
      },
    ];
    const players = [player("p1"), player("p2")];

    const result = computePlayerStats(tournaments, players);

    expect(result.map((r) => r.playerId)).toEqual(["p2", "p1"]);
  });
});

describe("computePlayerHistory", () => {
  const historyTournament = (
    overrides: Partial<TournamentForHistory> & { number: number; slug: string },
  ): TournamentForHistory => ({
    title: { ru: "", en: "" },
    format: "team",
    ...overrides,
  });

  it("reports the player's place and team name for a team tournament", () => {
    const tournaments = [
      historyTournament({
        slug: "t1",
        number: 1,
        format: "team",
        teams: [{ name: "Dragons", place: 2, players: [{ player: "p1" }] }],
      }),
    ];

    const result = computePlayerHistory(tournaments, "p1");

    expect(result).toEqual([
      {
        tournamentSlug: "t1",
        tournamentNumber: 1,
        title: { ru: "", en: "" },
        date: undefined,
        format: "team",
        teamName: "Dragons",
        place: 2,
      },
    ]);
  });

  it("reports place with no team name for an individual tournament", () => {
    const tournaments = [
      historyTournament({
        slug: "t1",
        number: 1,
        format: "individual",
        individualStandings: [{ place: 3, player: "p1" }],
      }),
    ];

    const result = computePlayerHistory(tournaments, "p1");

    expect(result).toMatchObject({ 0: { place: 3, teamName: null } });
  });

  it("skips tournaments the player doesn't actually appear in", () => {
    const tournaments = [
      historyTournament({
        slug: "t1",
        number: 1,
        format: "team",
        teams: [{ name: "Dragons", place: 1, players: [{ player: "someone-else" }] }],
      }),
    ];

    const result = computePlayerHistory(tournaments, "p1");

    expect(result).toEqual([]);
  });

  it("sorts by tournament number, most recent first", () => {
    const tournaments = [
      historyTournament({
        slug: "t1",
        number: 1,
        format: "individual",
        individualStandings: [{ place: 1, player: "p1" }],
      }),
      historyTournament({
        slug: "t3",
        number: 3,
        format: "individual",
        individualStandings: [{ place: 1, player: "p1" }],
      }),
      historyTournament({
        slug: "t2",
        number: 2,
        format: "individual",
        individualStandings: [{ place: 1, player: "p1" }],
      }),
    ];

    const result = computePlayerHistory(tournaments, "p1");

    expect(result.map((r) => r.tournamentNumber)).toEqual([3, 2, 1]);
  });
});
