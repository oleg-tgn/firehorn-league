import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { TournamentDTO } from "@/features/tournaments/queries";
import { formatTournamentDate } from "@/lib/utils";
import { AppLocale } from "@/data/types";
import { getLocale } from "next-intl/server";

export default async function TournamentCard({
  tournament,
  sizes,
}: {
  tournament: TournamentDTO;
  sizes: string;
}) {
  const locale = (await getLocale()) as AppLocale;

  const dateLabel = formatTournamentDate(tournament.date, locale);

  return (
    <Link
      href={`/tournaments/${tournament.slug}`}
      className="flex max-w-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white text-inherit no-underline transition-shadow duration-200 ease-in-out hover:shadow-xl"
    >
      <div className="relative aspect-6/3 w-full shrink-0">
        {tournament.banner?.desktop && (
          <Image
            src={tournament.banner.desktop}
            alt={tournament.title[locale]}
            fill
            sizes={sizes}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-col justify-center gap-2 p-4">
        <h2 className="text-lg leading-snug font-medium text-zinc-700">
          <span className="mr-2 text-zinc-500">#{tournament.number}</span>
          {tournament.title[locale]}
        </h2>
        <p className="text-sm text-zinc-500">
          {dateLabel}
          <br />
          {tournament.venue?.address?.[locale]}
        </p>
      </div>
    </Link>
  );
}
