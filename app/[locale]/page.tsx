import type { Metadata } from "next";
import VideoHero from "./_components/video-hero";
import TournamentCard from "./_components/tournament-card";
import SectionHeading from "@/components/section-heading";
import { getAllTournaments } from "@/features/tournaments/queries";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { after } from "next/server";
import { AppLocale } from "@/data/types";
import { absoluteUrl, localeAlternates, pageOpenGraph } from "@/lib/site-config";
import { logRedirectVisit } from "@/features/redirect-visits/queries";

type Props = {
  params: Promise<{ locale: AppLocale }>;
  searchParams: Promise<{ utm_source?: string }>;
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
// Subtracts the page's px-8 padding (64px) and gap-6 gutters (24px) so the
// browser requests an image sized to the actual card, not the raw viewport.
// Skipped for the 3-column tier — the offset rarely changes which next/image
// size bucket gets picked there, so plain 33vw keeps this readable.
// Capped past 1280px because the container is max-w-7xl and stops growing there.
const TOURNAMENT_CARD_IMAGE_SIZES =
  "(max-width: 639px) calc(100vw - 64px), (max-width: 1023px) calc(50vw - 44px), (max-width: 1279px) 33vw, 390px";

export default async function HomePage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const { utm_source } = await searchParams;
  if (utm_source) after(() => logRedirectVisit(utm_source, locale));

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
