import type { Metadata } from "next";
import VideoHero from "./_components/video-hero";
import TournamentCard from "./_components/tournament-card";
import SectionHeading from "@/components/section-heading";
import { getAllTournaments } from "@/features/tournaments/queries";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppLocale } from "@/data/types";
import { absoluteUrl, localeAlternates, pageOpenGraph } from "@/lib/site-config";

type Props = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return {
    alternates: {
      canonical: absoluteUrl(locale),
      languages: localeAlternates(""),
    },
    openGraph: pageOpenGraph(locale),
  };
}

// Matches the grid below 1:1 — 1 column under sm, 2 under lg, 3 at lg+.
// Capped past 1280px because the container is max-w-7xl and stops growing there.
const TOURNAMENT_CARD_IMAGE_SIZES =
  "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 390px";

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tournaments = await getAllTournaments();

  return (
    <div>
      <VideoHero />
      <main className="py-8 px-8">
        <div className="mx-auto w-full max-w-7xl">
          <SectionHeading size="lg" as="h1">
            {t("tournaments")}
          </SectionHeading>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tournaments.map((tournament) => (
              <TournamentCard
                key={tournament._id}
                tournament={tournament}
                sizes={TOURNAMENT_CARD_IMAGE_SIZES}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
