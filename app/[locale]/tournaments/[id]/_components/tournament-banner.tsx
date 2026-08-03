import Image from "next/image";

import { formatTournamentDate } from "@/lib/utils";
import { AppLocale } from "@/data/types";
import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  tournament: TournamentDTO;
  locale: AppLocale;
};

export default async function TournamentBanner({ tournament, locale }: Props) {
  const dateLabel = formatTournamentDate(tournament.date, locale);
  const venueLabel =
    tournament.venue?.address?.[locale] || tournament.venue?.name?.[locale];

  return (
    <div className="relative flex h-[65vh] min-h-100 sm:h-[50vh] sm:min-h-80 flex-col items-center justify-center overflow-hidden bg-stone-950 pt-20 after:absolute after:inset-0 after:bg-linear-to-b after:from-black/50 after:to-black/90 after:content-['']">
      {tournament.banner?.desktop && (
        <Image
          src={tournament.banner.desktop}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}
      <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
        <h1 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          <span className="text-zinc-400">#{tournament.number}</span>{" "}
          <span className="text-zinc-100">{tournament.title[locale]}</span>
        </h1>
        <div className="mt-1 flex flex-col text-base text-white/90">
          {dateLabel && <span className="text-zinc-400">{dateLabel}</span>}
          {venueLabel && <span className="text-zinc-100">{venueLabel}</span>}
        </div>
      </div>
    </div>
  );
}
