import Header from "@/components/header";
import VideoHero from "./_components/video-hero";
import TournamentCard from "./_components/tournament-card";
import SectionHeading from "@/components/section-heading";
import { getAllTournaments } from "@/features/tournaments/queries";
import { getTranslations } from "next-intl/server";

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
