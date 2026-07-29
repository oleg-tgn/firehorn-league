import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import Header from "@/components/Header";
import SidebarSections from "@/components/SidebarSections";

import { getTranslations } from "next-intl/server";

import {
  getAllTournaments,
  getTournamentBySlug,
} from "@/features/tournaments/queries";
import { AppLocale } from "@/data/types";
import TournamentBanner from "./_components/TournamentBanner";
import TournamentNav from "./_components/TournamentNav";
import StreamSection from "./_components/StreamSection";
import BracketSection from "./_components/BracketSection";
import IndividualStandingsSection from "./_components/IndividualStandingsSection";
import TeamsSection from "./_components/TeamsSection";
import PhotosSection from "./_components/PhotosSection";
import SponsorsSection from "./_components/SponsorsSection";

type Props = {
  params: Promise<{ id: string; locale: string }>;
};

type Section = {
  id: string;
  label: string;
  show: boolean;
  content: ReactNode;
};

export default async function TournamentPage({ params }: Props) {
  const { id, locale: rawLocale } = await params;
  const locale = rawLocale as AppLocale;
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
      <Header animated={false} />

      <TournamentBanner tournament={tournament} locale={locale} />

      <main className="px-6 py-12">
        <div className="mx-auto flex max-w-300 items-start gap-12">
          <SidebarSections
            items={sections}
            contentClassName="flex min-w-0 max-w-215 flex-1 flex-col gap-12"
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
