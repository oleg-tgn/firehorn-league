import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import VideoHero from "@/components/VideoHero";
import SectionHeading from "@/components/SectionHeading";
import {
  getAllTournaments,
  TournamentDTO,
} from "@/features/tournaments/queries";
import { formatTournamentDate } from "@/lib/utils";
import { AppLocale } from "@/data/types";
import { getLocale, getTranslations } from "next-intl/server";

async function TournamentCard({ tournament }: { tournament: TournamentDTO }) {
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
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-col justify-center gap-2 p-4">
        <h3 className="text-lg leading-snug font-medium text-zinc-700">
          <span className="mr-2 text-zinc-400">#{tournament.number}</span>
          {tournament.title[locale]}
        </h3>
        <p className="text-sm text-zinc-400">
          {dateLabel}
          <br />
          {tournament.venue?.address?.[locale]}
        </p>
      </div>
    </Link>
  );
}

export default async function HomePage() {
  const t = await getTranslations("home");
  const tournaments = await getAllTournaments();

  return (
    <div>
      <Header topScrollFull />
      <VideoHero />
      <main className="py-8">
        <div className="mx-auto w-full max-w-[1600px] px-8">
          <SectionHeading size="lg" as="h1">
            {t("tournaments")}
          </SectionHeading>
          <div className="grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 min-[1200px]:grid-cols-3">
            {tournaments.map((tournament) => (
              <TournamentCard key={tournament._id} tournament={tournament} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
