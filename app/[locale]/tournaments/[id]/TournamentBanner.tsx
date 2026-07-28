import { getTranslations } from "next-intl/server";

import { formatTournamentDate } from "@/lib/utils";
import { AppLocale } from "@/data/types";
import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  tournament: TournamentDTO;
  locale: AppLocale;
};

export default async function TournamentBanner({
  tournament,
  locale,
}: Props) {
  const t = await getTranslations("tournament");
  const dateLabel = formatTournamentDate(tournament.date, locale);

  return (
    <div
      className="relative flex h-[50vh] min-h-80 flex-col items-center justify-center overflow-hidden bg-stone-950 bg-cover bg-center after:absolute after:inset-0 after:bg-gradient-to-b after:from-black/50 after:to-black/90 after:content-['']"
      style={{
        backgroundImage: tournament.banner?.desktop
          ? `url(${tournament.banner.desktop})`
          : undefined,
      }}
    >
      <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
        <span className="text-sm font-semibold uppercase tracking-widest text-white/60">
          {t("number")}
          {tournament.number}
        </span>
        <h1 className="text-5xl font-bold leading-tight text-white [text-shadow:0_2px_16px_rgba(0,0,0,0.6)]">
          {tournament.title[locale]}
        </h1>
        <div className="mt-1 flex gap-4 text-base text-white/90 [&>span+span]:before:mr-4 [&>span+span]:before:content-['·']">
          {dateLabel && <span>{dateLabel}</span>}
          {tournament.venue?.address?.[locale] && (
            <span>{tournament.venue.address[locale]}</span>
          )}
        </div>
      </div>
    </div>
  );
}
