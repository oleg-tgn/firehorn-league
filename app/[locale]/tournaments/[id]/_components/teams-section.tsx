import { getTranslations } from "next-intl/server";

import SectionHeading from "@/components/section-heading";
import { formatPlayerName } from "@/features/tournaments/format-player-name";
import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  teams: TournamentDTO["teams"];
};

const PLACE_BORDER_COLORS: Record<number, string> = {
  1: "border-yellow-400",
  2: "border-zinc-400",
  3: "border-amber-600",
};

export default async function TeamsSection({ teams }: Props) {
  const t = await getTranslations("tournament");

  return (
    <>
      <SectionHeading>{t("teams")}</SectionHeading>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
        {[...teams]
          .sort((a, b) => (a.place ?? Infinity) - (b.place ?? Infinity))
          .map((team) => {
            const placeColor = team.place
              ? PLACE_BORDER_COLORS[team.place]
              : undefined;

            return (
              <div
                key={team.name}
                className={`rounded-lg bg-white p-5 shadow ${placeColor ? `border-l-4 ${placeColor}` : ""}`}
              >
                <h3
                  className={`mb-3 flex items-center gap-2 border-b-2 pb-2 text-base font-semibold text-zinc-700 ${placeColor ?? "border-b-[darkred]"}`}
                >
                  {team.place && (
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-medium text-zinc-500">
                      {team.place}
                    </span>
                  )}
                  {team.name}
                </h3>
                <ul className="flex list-none flex-col gap-2">
                  {team.players.map((player, i) => (
                    <li
                      key={i}
                      className="text-sm leading-snug text-zinc-600"
                    >
                      {formatPlayerName(player)}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
      </div>
    </>
  );
}
