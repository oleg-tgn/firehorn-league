import { getTranslations } from "next-intl/server";

import SectionHeading from "@/components/section-heading";
import { formatPlayerName } from "@/features/tournaments/format-player-name";
import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  standings: TournamentDTO["individualStandings"];
};

export default async function IndividualStandingsSection({ standings }: Props) {
  const t = await getTranslations("tournament");

  return (
    <>
      <SectionHeading>{t("individualStandings")}</SectionHeading>
      <ol className="mx-auto flex max-w-130 list-none flex-col gap-2">
        {[...standings]
          .sort((a, b) => a.place - b.place)
          .map((standing) => (
            <li
              key={`${standing.place}-${standing.nick}`}
              className="flex items-center gap-3 rounded-lg bg-white px-4 py-3 text-base text-zinc-600 first:border-l-4 first:border-l-yellow-400 nth-2:border-l-4 nth-2:border-l-zinc-400 nth-3:border-l-4 nth-3:border-l-amber-600"
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-sm font-medium text-zinc-500">
                {standing.place}
              </span>
              {formatPlayerName(standing)}
            </li>
          ))}
      </ol>
    </>
  );
}
