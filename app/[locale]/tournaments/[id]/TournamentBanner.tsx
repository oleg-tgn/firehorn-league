import Link from "next/link";
import { getTranslations } from "next-intl/server";

import { formatTournamentDate } from "@/lib/utils";
import { AppLocale } from "@/data/types";
import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  tournament: TournamentDTO;
  locale: AppLocale;
  prev?: TournamentDTO;
  next?: TournamentDTO;
};

export default async function TournamentBanner({
  tournament,
  locale,
  prev,
  next,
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

      <nav className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between bg-black/40 px-6 py-4 backdrop-blur-sm">
        <div className="flex flex-1 justify-start">
          {prev && (
            <Link
              href={`/tournaments/${prev.slug}`}
              className="flex max-w-60 items-center gap-2.5 text-white/75 no-underline transition-colors duration-200 hover:text-white"
            >
              <span className="shrink-0 text-xl">←</span>
              <span className="flex flex-col gap-0.5 overflow-hidden text-sm leading-[1.3]">
                <span className="text-xs uppercase tracking-widest opacity-60">
                  {t("prev")}
                </span>
                <span className="truncate">
                  #{prev.number} {prev.title[locale]}
                </span>
              </span>
            </Link>
          )}
        </div>

        <div className="flex flex-1 justify-end">
          {next && (
            <Link
              href={`/tournaments/${next.slug}`}
              className="flex max-w-60 items-center gap-2.5 text-white/75 no-underline transition-colors duration-200 hover:text-white"
            >
              <span className="flex flex-col gap-0.5 overflow-hidden text-sm leading-[1.3]">
                <span className="text-xs uppercase tracking-widest opacity-60">
                  {t("next")}
                </span>
                <span className="truncate">
                  #{next.number} {next.title[locale]}
                </span>
              </span>
              <span className="shrink-0 text-xl">→</span>
            </Link>
          )}
        </div>
      </nav>
    </div>
  );
}
