import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import SidebarSections from "@/components/sidebar-sections";

import { getTranslations, setRequestLocale } from "next-intl/server";

import {
  getAllTournaments,
  getTournamentBySlug,
  type TournamentDTO,
} from "@/features/tournaments/queries";
import { AppLocale } from "@/data/types";
import { routing } from "@/i18n/routing";
import {
  absoluteUrl,
  localeAlternates,
  pageOpenGraph,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";
import TournamentBanner from "./_components/tournament-banner";
import TournamentNav from "./_components/tournament-nav";
import StreamSection from "./_components/stream-section";
import BracketSection from "./_components/bracket-section";
import IndividualStandingsSection from "./_components/individual-standings-section";
import TeamsSection from "./_components/teams-section";
import PhotosSection from "./_components/photos-section";
import SponsorsSection from "./_components/sponsors-section";

type Props = {
  params: Promise<{ id: string; locale: string }>;
};

type Section = {
  id: string;
  label: string;
  show: boolean;
  content: ReactNode;
};

export async function generateStaticParams() {
  const tournaments = await getAllTournaments();
  return routing.locales.flatMap((locale) =>
    tournaments.map((tournament) => ({ locale, id: tournament.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, locale: rawLocale } = await params;
  const locale = rawLocale as AppLocale;

  const tournament = await getTournamentBySlug(id);
  if (!tournament) return {};

  const t = await getTranslations({
    locale,
    namespace: "metadata.tournament",
  });
  const path = `/tournaments/${tournament.slug}`;

  return {
    title: t("titleTemplate", {
      number: tournament.number,
      title: tournament.title[locale],
    }),
    description: t("description", { number: tournament.number }),
    alternates: {
      canonical: absoluteUrl(locale, path),
      languages: localeAlternates(path),
    },
    openGraph: pageOpenGraph(
      locale,
      path,
      tournament.banner?.desktop ? [tournament.banner.desktop] : undefined,
    ),
  };
}

function tournamentJsonLd(tournament: TournamentDTO, locale: AppLocale) {
  const venueName = tournament.venue?.name?.[locale];

  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: tournament.title[locale],
    url: absoluteUrl(locale, `/tournaments/${tournament.slug}`),
    ...(tournament.date && { startDate: tournament.date }),
    ...(tournament.banner?.desktop && { image: tournament.banner.desktop }),
    ...(venueName && {
      location: {
        "@type": "Place",
        name: venueName,
        address: tournament.venue?.address?.[locale] || undefined,
      },
    }),
    organizer: {
      "@type": "SportsOrganization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export default async function TournamentPage({ params }: Props) {
  const { id, locale: rawLocale } = await params;
  const locale = rawLocale as AppLocale;
  setRequestLocale(locale);

  const t = await getTranslations("tournament");

  const tournament = await getTournamentBySlug(id);
  if (!tournament) notFound();

  const number = tournament.number;

  // Sorted number desc by getAllTournaments(); only used to find neighbors.
  const all = await getAllTournaments();
  const prev = all.find((tt) => tt.number === number - 1);
  const next = all.find((tt) => tt.number === number + 1);

  const sections: Section[] = [
    {
      id: "sponsors",
      label: t("sponsors"),
      show: tournament.sponsors.length > 0,
      content: <SponsorsSection sponsors={tournament.sponsors} />,
    },
    {
      id: "stream",
      label: t("stream"),
      show: tournament.videos.length > 0,
      content: <StreamSection videos={tournament.videos} />,
    },
    {
      id: "bracket",
      label: t("bracket"),
      show: Boolean(tournament.bracket?.challongeId),
      content: (
        <BracketSection
          challongeId={tournament.bracket?.challongeId ?? ""}
          locale={locale}
        />
      ),
    },
    {
      id: "individualStandings",
      label: t("individualStandings"),
      show:
        tournament.format === "individual" &&
        tournament.individualStandings.length > 0,
      content: (
        <IndividualStandingsSection
          standings={tournament.individualStandings}
        />
      ),
    },
    {
      id: "teams",
      label: t("teams"),
      show: tournament.format === "team" && tournament.teams.length > 0,
      content: <TeamsSection teams={tournament.teams} />,
    },
    {
      id: "photos",
      label: t("photos"),
      show: Boolean(
        tournament.photos.length > 0 ||
        tournament.vkPhotoUrl ||
        tournament.googlePhotoUrl,
      ),
      content: (
        <PhotosSection
          photos={tournament.photos}
          vkPhotoUrl={tournament.vkPhotoUrl ?? ""}
          googlePhotoUrl={tournament.googlePhotoUrl ?? ""}
        />
      ),
    },
  ].filter((section) => section.show);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(tournamentJsonLd(tournament, locale)),
        }}
      />
      <TournamentBanner tournament={tournament} locale={locale} />

      <main className="px-8 py-12">
        <div className="mx-auto flex max-w-6xl items-start gap-12">
          <SidebarSections
            items={sections}
            contentClassName="flex min-w-0 max-w-4xl flex-1 flex-col gap-12"
          >
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24"
              >
                {section.content}
              </section>
            ))}
          </SidebarSections>
        </div>
      </main>

      <TournamentNav locale={locale} prev={prev} next={next} />
    </div>
  );
}
