import VideoHero from "./_components/video-hero";
import TournamentCard from "./_components/tournament-card";
import SectionHeading from "@/components/section-heading";
import { getAllTournaments } from "@/features/tournaments/queries";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppLocale } from "@/data/types";

type Props = {
  params: Promise<{ locale: AppLocale }>;
};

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
